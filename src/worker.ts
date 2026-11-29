interface StudyAiBinding {
  run(model: string, input: {
    messages: Array<{role: "system" | "user"; content: string}>;
    max_tokens: number;
    temperature: number;
  }): Promise<unknown>;
}
interface StudyEnv {
  AI: StudyAiBinding;
  ASSETS: { fetch(request: Request): Promise<Response> };
}
interface TutorPayload {
  subject?: string;
  topic?: string;
  question?: string;
  answer?: string;
  working?: string;
  action?: string;
}
const MODEL = "@cf/google/gemma-4-26b-a4b-it";
const windows = new Map<string,{start:number;count:number}>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 8;
const json = (value: unknown, status = 200) => new Response(JSON.stringify(value), {
  status,
  headers: {"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"}
});
function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0,max) : "";
}
function allowedOrigin(request: Request): boolean {
  const origin = request.headers.get("Origin");
  return !origin || origin === new URL(request.url).origin;
}
function rateLimited(request: Request): boolean {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const now = Date.now();
  const current = windows.get(ip);
  if (!current || now - current.start >= WINDOW_MS) {
    windows.set(ip,{start:now,count:1});
    return false;
  }
  current.count += 1;
  return current.count > MAX_REQUESTS_PER_WINDOW;
}
function extractReply(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (!value || typeof value !== "object") return "";
  const object = value as Record<string, unknown>;
  if (typeof object.response === "string") return object.response.trim();
  if (typeof object.output_text === "string") return object.output_text.trim();
  if (typeof object.text === "string") return object.text.trim();
  if (typeof object.content === "string") return object.content.trim();
  if (Array.isArray(object.choices) && object.choices.length) {
    const first = object.choices[0] as Record<string, unknown>;
    const message = first?.message as Record<string, unknown> | undefined;
    const delta = first?.delta as Record<string, unknown> | undefined;
    if (typeof message?.content === "string") return message.content.trim();
    if (typeof delta?.content === "string") return delta.content.trim();
    if (typeof first?.text === "string") return first.text.trim();
  }
  return "";
}
export default {
  async fetch(request: Request, env: StudyEnv): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/health") {
      if (!allowedOrigin(request)) return json({ok:false,error:"Origin not allowed."},403);
      if (request.method !== "GET") return json({ok:false,error:"Method not allowed."},405);
      return json({ok:true,service:"Studeed Study Coach",model:MODEL,aiBindingConfigured:!!env.AI && typeof env.AI.run === "function"});
    }
    if (url.pathname === "/api/tutor") {
      if (!allowedOrigin(request)) return json({error:"Origin not allowed."},403);
      if (request.method !== "POST") return json({error:"Method not allowed."},405);
      if (rateLimited(request)) return json({error:"You've sent several requests. Take a short break, then try again."},429);
      const raw = await request.text();
      if (raw.length > 6500) return json({error:"That request is too long. Shorten it and try again."},413);
      let payload: TutorPayload;
      try { payload = JSON.parse(raw) as TutorPayload; }
      catch { return json({error:"The request could not be read."},400); }
      const subject = clean(payload.subject,60);
      const topic = clean(payload.topic,120);
      const question = clean(payload.question,1200);
      const answer = clean(payload.answer,2500);
      const working = clean(payload.working,2500);
      const action = payload.action === "hint" ? "hint" : "coach";
      if (!question || !subject) return json({error:"Choose a subject and enter a question first."},400);
      const system = [
        "You are the Studeed Study Coach, helping a UK Year 10 student revise GCSE-level material.",
        "Teach, do not just give answers. Be calm, concise, age-appropriate and specific. Use British English.",
        "For maths, show correct steps and check calculations carefully. For science, use accurate GCSE vocabulary. For English, guide analysis and feedback rather than writing a finished assessed response. For Christianity/RE, distinguish beliefs and denominations where relevant.",
        "If asked for a hint, give one useful hint and ask the student to try the next step; do not reveal the full answer immediately.",
        "If asked to check an attempt, say what is correct, identify the first exact error if any, explain why, and give one next step. If no attempt is supplied, explain the concept briefly and offer a small practice question.",
        "Do not invent the student's exam board, school syllabus, teacher instructions or assessment format. State uncertainty where needed.",
        "Do not write a complete assignment or produce a submission-ready essay. If the student says a teacher has prohibited AI for an assignment, remind them to follow that instruction and offer only general revision of the underlying topic outside that assignment.",
        "Do not ask for or repeat personal identifying information. Never ask the student to share school login details.",
        "Use plain text, short paragraphs and simple step-by-step explanations. Avoid long walls of text."
      ].join(" ");
      const user = [
        "Subject: "+subject,
        topic ? "Topic: "+topic : "",
        "Request type: "+(action === "hint" ? "Give one hint" : "Explain and coach"),
        "Question or concept: "+question,
        answer ? "Student answer: "+answer : "Student answer: not supplied",
        working ? "Student working / ideas: "+working : "Student working / ideas: not supplied",
        action === "hint"
          ? "Give one hint that helps the student make progress without revealing the complete solution."
          : "Respond to the student's question and attempt. Keep the response focused and end with one small next step or check question."
      ].filter(Boolean).join("\n");
      try {
        const result = await env.AI.run(MODEL,{
          messages:[{role:"system",content:system},{role:"user",content:user}],
          max_tokens:320,
          temperature:0.2
        });
        const reply = extractReply(result);
        if (!reply) {
          const object = result && typeof result === "object" ? result as Record<string, unknown> : null;
          const choices = object && Array.isArray(object.choices) ? object.choices : [];
          const first = choices.length && choices[0] && typeof choices[0] === "object" ? choices[0] as Record<string, unknown> : null;
          const message = first?.message && typeof first.message === "object" ? first.message as Record<string, unknown> : null;
          const diagnostic = {
            resultType: typeof result,
            resultConstructor: result && typeof result === "object" ? (result as {constructor?:{name?:string}}).constructor?.name || "object" : null,
            resultKeys: object ? Object.keys(object).slice(0,20) : [],
            responseType: object ? typeof object.response : "missing",
            outputTextType: object ? typeof object.output_text : "missing",
            choicesLength: choices.length,
            firstChoiceKeys: first ? Object.keys(first).slice(0,12) : [],
            messageKeys: message ? Object.keys(message).slice(0,12) : [],
            contentType: message ? typeof message.content : "missing"
          };
          return json({error:"The study coach returned an empty reply. Try again.",diagnostic},502);
        }
        return json({reply:reply.slice(0,5000)});
      } catch {
        return json({error:"The study coach could not respond. Your saved work is safe; try again later."},503);
      }
    }
    return env.ASSETS.fetch(request);
  }
};
