interface Question {
  correctOption: number;
  topic: string;
  q: string;
  a: string[];
  options: string[];
  hint: string;
  why: string;
}

interface Flashcard {
  topic: string;
  front: string;
  back: string;
}

interface ProgressState {
  answered: number;
  correct: number;
  done: number[];
}

interface RecallState {
  known: number[];
  reviewed: number[];
}

const bank: Question[]=[
{correctOption:0,topic:"index laws",q:"Simplify: x⁴ × x³",a:["x^7","x7"],options:["x⁷","x¹²","x³","x¹"],hint:"When multiplying powers with the same base, add the indices.",why:"Keep the base x and add the powers: 4 + 3 = 7. So the answer is x⁷."},
{correctOption:0,topic:"index laws",q:"Simplify: x⁹ ÷ x⁴",a:["x^5","x5"],options:["x⁵","x¹³","x³⁶","x⁴"],hint:"When dividing powers with the same base, subtract the indices.",why:"9 − 4 = 5, so the answer is x⁵."},
{correctOption:0,topic:"index laws",q:"Simplify: (x³)⁴",a:["x^12","x12"],options:["x¹²","x⁷","x⁹","x⁶"],hint:"A power raised to another power means multiply the indices.",why:"3 × 4 = 12, so the answer is x¹²."},
{correctOption:0,topic:"index laws",q:"Write x⁻³ using a positive index.",a:["1/x^3","1/x3"],options:["1/x³","−x³","x³","3/x"],hint:"A negative index means take the reciprocal.",why:"x⁻³ = 1 ÷ x³ = 1/x³."},
{correctOption:0,topic:"standard form",q:"Write 4,500,000 in standard form.",a:["4.5x10^6","4.5*10^6","4.5 × 10^6","4.5e6"],options:["4.5 × 10⁶","45 × 10⁵","4.5 × 10⁻⁶","0.45 × 10⁶"],hint:"Move the decimal point until the first number is between 1 and 10. Count the places.",why:"4,500,000 = 4.5 × 10⁶. The decimal point moved 6 places to the left."},
{correctOption:0,topic:"standard form",q:"Write 0.000072 in standard form.",a:["7.2x10^-5","7.2*10^-5","7.2 × 10^-5","7.2e-5"],options:["7.2 × 10⁻⁵","7.2 × 10⁵","72 × 10⁻⁵","0.72 × 10⁻⁵"],hint:"The first number must be between 1 and 10. A small decimal gives a negative power.",why:"0.000072 = 7.2 × 10⁻⁵. The decimal moved 5 places to the right, so the power is negative."},
{correctOption:0,topic:"expanding brackets",q:"Expand: 3(2x − 5)",a:["6x-15","6x − 15"],options:["6x − 15","6x + 15","5x − 15","6x − 5"],hint:"Multiply every term inside the bracket by 3.",why:"3 × 2x = 6x and 3 × −5 = −15. The result is 6x − 15."},
{correctOption:0,topic:"expanding brackets",q:"Expand and simplify: 2(x + 4) + 3x",a:["5x+8","5x + 8"],options:["5x + 8","5x + 4","2x + 8","5x − 8"],hint:"Expand the bracket first, then collect the x terms.",why:"2(x + 4) = 2x + 8. Then 2x + 3x + 8 = 5x + 8."},
{correctOption:0,topic:"factorising",q:"Factorise: x² + 7x + 12",a:["(x+3)(x+4)","(x+4)(x+3)"],options:["(x + 3)(x + 4)","(x + 2)(x + 6)","(x − 3)(x − 4)","(x + 1)(x + 12)"],hint:"Find two numbers that multiply to 12 and add to 7.",why:"3 × 4 = 12 and 3 + 4 = 7, so (x + 3)(x + 4)."},
{correctOption:0,topic:"linear equations",q:"Solve: 3x + 7 = 22. Give the value of x.",a:["5","x=5"],options:["5","3","7","15"],hint:"Undo the +7 first, then undo the multiplication by 3.",why:"Subtract 7 from both sides: 3x = 15. Divide by 3: x = 5."},
{correctOption:0,topic:"percentages",q:"A £80 item is reduced by 15%. What is the new price in pounds?",a:["68","£68","68.00"],options:["£68","£65","£72","£12"],hint:"Find 15% of £80, then subtract that amount from £80.",why:"15% of 80 = 12. Then 80 − 12 = £68."},
{correctOption:0,topic:"quadratics",q:"Solve: x² − 5x + 6 = 0. Give both solutions separated by a comma.",a:["2,3","3,2","x=2,x=3","x=3,x=2"],options:["2, 3","−2, −3","1, 6","−1, −6"],hint:"Find two numbers that multiply to +6 and add to −5.",why:"(x − 2)(x − 3) = 0, so x = 2 or x = 3."}
];
const cards: Flashcard[]=[
{topic:"index laws",front:"What happens to indices when you multiply powers with the same base?",back:"Add the indices. Example: x³ × x⁴ = x⁷."},
{topic:"index laws",front:"What happens to indices when you divide powers with the same base?",back:"Subtract the indices. Example: x⁸ ÷ x³ = x⁵."},
{topic:"index laws",front:"How do you simplify a power raised to another power?",back:"Multiply the indices. Example: (x²)³ = x⁶."},
{topic:"index laws",front:"What does a negative index mean?",back:"Take the reciprocal. Example: x⁻² = 1/x²."},
{topic:"standard form",front:"What is standard form?",back:"A × 10ⁿ, where 1 ≤ A < 10 and n is an integer."},
{topic:"standard form",front:"When is the power of 10 negative in standard form?",back:"When the original number is between 0 and 1."},
{topic:"expanding brackets",front:"How do you expand a single bracket?",back:"Multiply every term inside the bracket by the term outside."},
{topic:"expanding brackets",front:"Expand: 4(x − 3)",back:"4x − 12. Multiply both terms by 4."},
{topic:"factorising",front:"What is factorising?",back:"Writing an expression as a product of brackets or factors."},
{topic:"linear equations",front:"What must you do to keep an equation balanced?",back:"Do the same operation to both sides."},
{topic:"percentages",front:"How do you find 10% of an amount?",back:"Divide the amount by 10."},
{topic:"quadratics",front:"What does the zero product rule tell you?",back:"If ab = 0, then a = 0 or b = 0."}
];
const $=(id: string): any=>document.getElementById(id);
const read=<T>(key: string,fallback: T): T=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
let state: ProgressState=read<ProgressState>("studeed-progress",{answered:0,correct:0,done:[]});
let recall: RecallState=read<RecallState>("studeed-flashcards",{known:[],reviewed:[]});
let queue: number[]=[],index=0,locked=false,cardIndex=0,revealed=false,selectedChoice: number | null=null;
function save(){localStorage.setItem("studeed-progress",JSON.stringify(state));renderStats()}
function renderStats(): void{$("answered").textContent=state.answered;$("correct").textContent=state.correct;$("accuracy").textContent=state.answered?Math.round(state.correct/state.answered*100)+"%":"—";$("topiccount").textContent=Math.min(state.done.length,bank.length)+" / "+bank.length;$("progressfill").style.width=Math.min(state.done.length/bank.length*100,100)+"%";$("progressnote").textContent=state.done.length>=bank.length?"All starter questions completed. Revisit a topic to keep practising.":state.done.length?state.done.length+" of "+bank.length+" starter questions answered.":"Start a session to build your progress."}
function showView(name: string){document.querySelectorAll<HTMLElement>(".view").forEach(v=>v.classList.toggle("active",v.id===name));document.querySelectorAll<HTMLElement>(".nav button").forEach(b=>b.classList.toggle("active",b.dataset.view===name));$("crumb").textContent=name==="home"?"overview":name==="practice"?"practice":"flashcards";if(name==="flashcards")renderCard()}
document.querySelectorAll<HTMLElement>("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll<HTMLElement>("[data-goto]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.goto)));
document.querySelectorAll<HTMLElement>(".subject").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll<HTMLElement>(".subject").forEach(x=>x.classList.remove("active"));b.classList.add("active");$("subjectnote").textContent=b.dataset.subject==="maths"?"Maths practice and flashcards are available now. More subjects are being built.":"This subject is coming soon. Maths is available to practise now."}));
function setMathText(el: any,value: string){el.replaceChildren();const parts=String(value).split(/([A-Za-z0-9]+\/[A-Za-z0-9⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g);for(const part of parts){const match=part.match(/^([A-Za-z0-9]+)\/([A-Za-z0-9⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/);if(!match){el.append(document.createTextNode(part));continue}const frac=document.createElement("span");frac.className="frac";const top=document.createElement("span");top.className="frac-top";top.textContent=match[1];const line=document.createElement("span");line.className="frac-line";const bottom=document.createElement("span");bottom.className="frac-bottom";bottom.textContent=match[2];frac.append(top,line,bottom);el.append(frac)}}
function normal(s: string){return s.toLowerCase().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,c=>String("⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c))).replace(/[⁻−]/g,"-").replace(/⁺/g,"+").replace(/[\s£,]/g,"").replace(/[×·]/g,"x").replace(/\*+/g,"x").replace(/\^/g,"")}
function start(){queue=[...bank.keys()].sort(()=>Math.random()-.5);index=0;showView("practice");showQuestion()}
function showQuestion(): void{locked=false;selectedChoice=null;const item=bank[queue[index]];$("qtopic").textContent=item.topic;setMathText($("prompt"),item.q);$("qnumber").textContent="question "+(index+1)+" of "+queue.length;$("sessionfill").style.width=(index/queue.length*100)+"%";$("answer").value="";$("answer").disabled=false;$("hint").classList.remove("show");setMathText($("hint"),item.hint);$("feedback").className="feedback";$("feedback").textContent="";$("next").style.display="none";$("hintbtn").style.display="";$("choices").replaceChildren();item.options.forEach((option,i)=>{const b=document.createElement("button");b.type="button";b.className="choice";b.innerHTML='<span class="choice-letter">'+String.fromCharCode(65+i)+'</span>';const label=document.createElement("span");setMathText(label,option);b.append(label);b.addEventListener("click",()=>{document.querySelectorAll<HTMLElement>(".choice").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");selectedChoice=i;$("answer").value=option});$("choices").append(b)});$("answer").focus()}
$("answer").addEventListener("input",()=>{selectedChoice=null;document.querySelectorAll<HTMLElement>(".choice").forEach(x=>x.classList.remove("selected"))});
$("numpad").addEventListener("click",e=>{const b=e.target.closest("[data-key]");if(!b||$("answer").disabled)return;const input=$("answer"),key=b.dataset.key,start=input.selectionStart??input.value.length,end=input.selectionEnd??input.value.length;let next=start;if(key==="clear"){input.value="";next=0}else if(key==="backspace"){if(start===end&&start>0)input.value=input.value.slice(0,start-1)+input.value.slice(end);else input.value=input.value.slice(0,start)+input.value.slice(end);next=Math.max(0,start-1)}else{const insert=key==="()"?"()":key;input.value=input.value.slice(0,start)+insert+input.value.slice(end);next=start+(key==="()"?1:insert.length)}input.focus();input.setSelectionRange(next,next);selectedChoice=null;document.querySelectorAll<HTMLElement>(".choice").forEach(x=>x.classList.remove("selected"))});
$("start").addEventListener("click",start);
$("answerform").addEventListener("submit",e=>{e.preventDefault();if(locked)return;const item=bank[queue[index]],v=normal($("answer").value);if(!v){$("answer").focus();return}const ok=selectedChoice!==null?selectedChoice===item.correctOption:item.a.some(a=>normal(a)===v);locked=true;state.answered++;if(ok)state.correct++;if(!state.done.includes(queue[index]))state.done.push(queue[index]);save();$("answer").disabled=true;$("hintbtn").style.display="none";$("feedback").className="feedback show "+(ok?"good":"bad");$("feedback").innerHTML="<strong>"+(ok?"correct.":"incorrect.")+"</strong><p></p>";setMathText($("feedback").querySelector("p"),item.why);$("next").style.display="inline-block";$("next").textContent=index===queue.length-1?"finish session ✓":"next question →"});
$("hintbtn").addEventListener("click",()=>$("hint").classList.toggle("show"));
$("next").addEventListener("click",()=>{if(index<queue.length-1){index++;showQuestion()}else{showView("home");$("progressnote").textContent="Session complete.";renderStats()}});
function renderCard(): void{const c=cards[cardIndex];$("cardtopic").textContent=c.topic;$("cardposition").textContent=(cardIndex+1)+" / "+cards.length;$("cardfill").style.width=((cardIndex+1)/cards.length*100)+"%";$("cardlabel").textContent=revealed?"answer · take a moment to understand":"prompt · tap to reveal";setMathText($("cardtext"),revealed?c.back:c.front);$("cardhint").textContent=revealed?"tap again or choose how well you remembered":"think of the rule before flipping";$("flip").textContent=revealed?"hide answer":"reveal answer";$("stilllearning").textContent=cards.length-recall.known.length;$("remembered").textContent=recall.known.length;$("reviewed").textContent=recall.reviewed.length;$("deckcount").textContent=cards.length+" cards"}
function flipCard(){revealed=!revealed;renderCard()}
$("flashcard").addEventListener("click",flipCard);$("flip").addEventListener("click",flipCard);
function rateCard(known: boolean){if(!recall.reviewed.includes(cardIndex))recall.reviewed.push(cardIndex);if(known){if(!recall.known.includes(cardIndex))recall.known.push(cardIndex)}else{recall.known=recall.known.filter(x=>x!==cardIndex)}localStorage.setItem("studeed-flashcards",JSON.stringify(recall));cardIndex=(cardIndex+1)%cards.length;revealed=false;renderCard()}
$("known").addEventListener("click",()=>rateCard(true));$("again").addEventListener("click",()=>rateCard(false));
$("today").textContent=new Intl.DateTimeFormat("en-GB",{weekday:"long",day:"numeric",month:"long"}).format(new Date());

// Year 10 exam-prep interactions; progress remains local like the rest of Studeed.
const examPrepKey = "studeed-exam-prep-v1";
let examPrepState = read(examPrepKey,{});
document.querySelectorAll<HTMLElement>("[data-reveal]").forEach(button=>{
  button.addEventListener("click",()=>{
    const panel=$(button.dataset.reveal);
    if(!panel)return;
    panel.classList.toggle("show");
    button.textContent=panel.classList.contains("show")?"Hide worked answer":"Show worked answer";
  });
});
document.querySelectorAll<HTMLInputElement>("[data-exam-task]").forEach(box=>{
  const key=box.dataset.examTask;
  box.checked=!!examPrepState[key];
  box.addEventListener("change",()=>{
    examPrepState[key]=box.checked;
    localStorage.setItem(examPrepKey,JSON.stringify(examPrepState));
  });
});

renderStats();renderCard();
