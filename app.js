
const state = {
  screen: "home",
  readiness: {},
  selectedType: null,
  intention: null,
  stuckKey: null,
  promptIndex: 0,
  clutchUnlocked: false,
  clutchGear: "neutral",
  clutchScriptIndex: 0,
  clutchFeedback: true
};

const readinessItems = [
  "Am I willing to learn something rather than only prove something?",
  "Can I hear a view I dislike without treating the person as the problem?",
  "Am I calm enough to stay curious when I feel challenged?",
  "Can I accept that we may finish without agreement?",
  "Is there enough trust or safety for this conversation to be useful?"
];

const intentions = [
  {id:"understand", label:"Understand before answering", note:"Listen for the idea beneath the position."},
  {id:"curious", label:"Stay curious", note:"Ask a real question whose answer you do not already know."},
  {id:"complexity", label:"Look for complexity", note:"Resist forcing either person into a simpler position than they hold."},
  {id:"change", label:"Allow myself to be changed", note:"Notice one thing that could genuinely alter your view."},
  {id:"connection", label:"Protect the relationship", note:"Disagree with the claim without turning the person into an opponent."}
];

const stuck = {
  talkingPast: {
    label:"We’re talking past each other",
    prompts:[
      {title:"Check the disagreement", text:"“Can I check what you think we actually disagree about?”"},
      {title:"Find the hidden agreement", text:"“What do we already agree on before we get to the difficult bit?”"}
    ]
  },
  angry: {
    label:"I’m getting angry",
    prompts:[
      {title:"Name the temperature", text:"“I want to keep talking, but I’m getting too wound up to listen well. Can we slow this down?”"},
      {title:"Return to the question", text:"“What is the one thing you most want me to understand?”"}
    ]
  },
  notListening: {
    label:"They’re not listening",
    prompts:[
      {title:"Ask for a mirror", text:"“Before we go on, could you tell me what you think I’m saying? I’ll do the same for you.”"},
      {title:"Make it smaller", text:"“Could we take one part of this at a time?”"}
    ]
  },
  imNotListening: {
    label:"I’m not listening",
    prompts:[
      {title:"Switch jobs", text:"“Give me a minute. I’ve been preparing my answer instead of listening. Say that last part again.”"},
      {title:"Ask for the story", text:"“What experience makes this issue matter so much to you?”"}
    ]
  },
  facts: {
    label:"We’re stuck on facts",
    prompts:[
      {title:"Separate fact from meaning", text:"“Suppose we agreed on the facts. What would we still disagree about?”"},
      {title:"Identify the value", text:"“What value are you trying to protect with your position?”"}
    ]
  },
  attacked: {
    label:"I feel attacked",
    prompts:[
      {title:"Set a boundary without ending it", text:"“I want to understand your point. I can do that better if we stay with the idea rather than judging each other.”"},
      {title:"Clarify intent", text:"“Was that meant as a criticism of my view, or of me?”"}
    ]
  },
  meaning: {
    label:"I want to understand what they really mean",
    prompts:[
      {title:"Invite the strongest version", text:"“What is the best argument for your position, in your own words?”"},
      {title:"Ask what sits underneath", text:"“What are you most worried would happen if your view were ignored?”"}
    ]
  },
  stop: {
    label:"I need to stop without storming off",
    prompts:[
      {title:"Pause with a return", text:"“I don’t think I can do this conversation well right now. Can we stop and come back to it?”"},
      {title:"Preserve the relationship", text:"“I care more about getting this conversation right than finishing it tonight.”"}
    ]
  }
};

const scenarios = [
  {
    title:"The family group chat",
    story:"A relative forwards a political clip to the family chat. One person says it is misleading and asks for it to be removed. Another says deleting it would be censorship. The conversation quickly becomes about who is allowed to decide what counts as reliable.",
    qs:["What is the argument actually about: truth, trust, authority, or something else?","Which question would help each side feel understood?","What would a healthy outcome look like if nobody changed their mind?"]
  },
  {
    title:"Phones at dinner",
    story:"One person wants everyone to leave phones outside the room during dinner. Another says they are expecting an important message and refuses. Both think the other is being unreasonable.",
    qs:["Is this mainly a debate, a negotiation, or a healthy argument?","What value is each person protecting?","What could each person say that would make the disagreement more productive?"]
  },
  {
    title:"The school reading list",
    story:"A parent wants a controversial novel removed from a school reading list. A teacher thinks removing it would avoid exactly the kind of difficult discussion pupils should learn to handle.",
    qs:["What might each side be afraid of?","Which assumptions could be tested rather than asserted?","Can you state the opposing view in a way its supporter would recognise?"]
  },
  {
    title:"Working from home",
    story:"A manager wants the team in the office three days a week. A colleague argues that output matters more than location and sees the rule as distrust. Both have evidence for their view.",
    qs:["What facts matter, and what values remain after the facts?","Where is negotiation possible?","What could either side learn from the other before proposing a solution?"]
  },
  {
    title:"The holiday tradition",
    story:"Two siblings disagree about whether to keep a family tradition that one finds meaningful and the other finds outdated. Neither wants to hurt their parents.",
    qs:["What is at stake beyond the practical decision?","What would curiosity sound like here?","How could they disagree without asking the other to abandon what the tradition means to them?"]
  }
];

const resources = [
  {cat:"core", type:"GUIDE", title:"Am I ready to argue?", desc:"A pre-argument gut check for whether a healthy conversation is possible.", url:"https://www.forthesakeofargument.org/resources/am-i-ready-to-argue"},
  {cat:"core", type:"VIDEO", title:"3 Types of Argument", desc:"FSA's distinction between debate, negotiation and healthy argument.", url:"https://www.forthesakeofargument.org/resources/3-types-of-argument-2"},
  {cat:"core", type:"VIDEO", title:"5 Prompts for Healthy Arguments", desc:"Prompts intended to help when a disagreement becomes difficult.", url:"https://www.forthesakeofargument.org/resources/5-prompts-for-healthy-arguments"},
  {cat:"core", type:"VIDEO", title:"Setting Intentions for a Healthy Argument", desc:"Five intentions for getting into a healthier argument mindset.", url:"https://www.forthesakeofargument.org/resources/setting-intentions-for-a-healthy-argument"},
  {cat:"story", type:"STORY", title:"Does Israel Fit?", desc:"A rabbi and publisher disagree over including Yom Ha'atzmaut in a book on Jewish holidays.", url:"https://www.forthesakeofargument.org/resources/does-israel-fit"},
  {cat:"story", type:"STORY", title:"The Eleventh Plague", desc:"A father and teenage son disagree about a contemporary Passover Haggadah and what belongs at the Seder table.", url:"https://www.forthesakeofargument.org/resources"},
  {cat:"story", type:"COLLECTION", title:"It's Been a Year: War Stories 2", desc:"Four argument stories about difficult issues emerging from the war.", url:"https://www.forthesakeofargument.org/resources/its-been-a-year-war-stories-2"},
  {cat:"story", type:"COLLECTION", title:"Democratya Booklet", desc:"Four stories focused on Israel's judicial reforms and protest movement.", url:"https://www.forthesakeofargument.org/resources/democratya-booklet"},
  {cat:"story", type:"STORY", title:"My Comfort Zone", desc:"A disagreement about collective security and the emotional security of young people.", url:"https://www.forthesakeofargument.org/resources"},
  {cat:"video", type:"VIDEO", title:"Argument as Creation", desc:"A Hasidic teaching used to frame argument as something generative.", url:"https://www.forthesakeofargument.org/resources"},
  {cat:"video", type:"VIDEO", title:"What Makes a Topic Maximally Controversial?", desc:"A framework for recognising topics likely to generate especially difficult disagreement.", url:"https://www.forthesakeofargument.org/resources"},
  {cat:"video", type:"VIDEO", title:"The existential conflict and the values conflict", desc:"A distinction between different kinds of conflict in arguments about the Israel-Hamas war.", url:"https://www.forthesakeofargument.org/resources"},
  {cat:"video", type:"VIDEO", title:"The Role of Arguments in Israel Education", desc:"How healthy arguments can function as an educational method rather than a failure of teaching.", url:"https://www.forthesakeofargument.org/resources"}
];

function go(screen){
  state.screen = screen;
  document.querySelectorAll(".screen").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".hero").forEach(el => el.style.display = screen==="home" ? "" : "none");
  if(screen!=="home") document.getElementById(screen).classList.add("active");
  document.querySelectorAll(".bottom-nav button").forEach(b => b.classList.toggle("nav-active", b.dataset.go===screen || (["before","clutch"].includes(screen) && b.dataset.go==="home")));
  window.scrollTo({top:0, behavior:"smooth"});
}

document.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click",()=>go(b.dataset.go)));

function renderReadiness(){
  const wrap=document.getElementById("readinessQuestions");
  wrap.innerHTML="";
  readinessItems.forEach((q,i)=>{
    const row=document.createElement("div");
    row.className="check-row";
    row.innerHTML=`<span>${q}</span><div class="toggle">
      <button data-i="${i}" data-v="0">No</button><button data-i="${i}" data-v="1">Yes</button>
    </div>`;
    wrap.appendChild(row);
  });
  wrap.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{
    state.readiness[b.dataset.i]=Number(b.dataset.v);
    wrap.querySelectorAll(`button[data-i="${b.dataset.i}"]`).forEach(x=>x.classList.toggle("active",x===b));
    readinessScore();
  }));
}
function readinessScore(){
  const vals=Object.values(state.readiness);
  const box=document.getElementById("readinessScore");
  if(vals.length<readinessItems.length){box.textContent=`${vals.length} of ${readinessItems.length} answered.`;return;}
  const score=vals.reduce((a,b)=>a+b,0);
  if(score>=4) box.innerHTML="<strong>Probably ready.</strong> Choose an intention, then go in curious.";
  else if(score>=2) box.innerHTML="<strong>Maybe.</strong> Notice which answers were “No”. You may need a boundary, a pause or a different goal.";
  else box.innerHTML="<strong>Probably not yet.</strong> A healthy argument may not be possible or useful right now.";
}

document.querySelectorAll("[data-type]").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll("[data-type]").forEach(x=>x.classList.toggle("selected",x===b));
  const type=b.dataset.type; state.selectedType=type;
  const out=document.getElementById("typeResult"); out.classList.remove("hidden");
  const copy={
    debate:"This sounds like a debate. Make the claim clear, agree what evidence counts and avoid pretending persuasion is the same as mutual understanding.",
    negotiation:"This sounds like a negotiation. Name the needs and constraints, then look for a decision both sides can live with.",
    healthy:"This is the strongest fit for a healthy argument. The aim is not necessarily agreement; it is to understand, test and possibly enlarge both perspectives."
  };
  out.textContent=copy[type];
}));

function renderIntentions(){
  const wrap=document.getElementById("intentions");
  intentions.forEach(x=>{
    const b=document.createElement("button"); b.className="chip"; b.textContent=x.label;
    b.addEventListener("click",()=>{
      state.intention=x.id;
      wrap.querySelectorAll(".chip").forEach(c=>c.classList.toggle("selected",c===b));
      const out=document.getElementById("intentionResult"); out.classList.remove("hidden");
      out.innerHTML=`<strong>${x.label}</strong><br>${x.note}`;
      localStorage.setItem("fsa_intention",JSON.stringify(x));
    });
    wrap.appendChild(b);
  });
}
function renderStuck(){
  const wrap=document.getElementById("stuckChoices");
  Object.entries(stuck).forEach(([key,val])=>{
    const b=document.createElement("button");b.className="choice";b.innerHTML=`<strong>${val.label}</strong><span>Tap for one thing to try now.</span>`;
    b.addEventListener("click",()=>{
      state.stuckKey=key;state.promptIndex=0;
      wrap.querySelectorAll(".choice").forEach(c=>c.classList.toggle("selected",c===b));
      showPrompt();
    });
    wrap.appendChild(b);
  });
}
function showPrompt(){
  const item=stuck[state.stuckKey]; if(!item)return;
  const p=item.prompts[state.promptIndex%item.prompts.length];
  document.getElementById("promptTitle").textContent=p.title;
  document.getElementById("promptText").textContent=p.text;
  document.getElementById("promptCard").classList.remove("hidden");
}
document.getElementById("anotherPrompt").addEventListener("click",()=>{state.promptIndex++;showPrompt();});
document.getElementById("copyPrompt").addEventListener("click",async()=>{
  const txt=document.getElementById("promptText").textContent.replace(/[“”]/g,'"');
  try{await navigator.clipboard.writeText(txt);document.getElementById("copyPrompt").textContent="Copied";setTimeout(()=>document.getElementById("copyPrompt").textContent="Copy words",1200);}
  catch(e){document.getElementById("copyPrompt").textContent="Select text";}
});



const clutchGears = {
  neutral: {
    title:"Neutral",
    text:"Pause. Breathe. Notice the conversation before deciding your next move.",
    scripts:[]
  },
  question: {
    title:"Question",
    text:"Choose curiosity. Ask something whose answer could genuinely change what you understand.",
    scripts:[
      "What matters most to you about this?",
      "What do you think I may be missing?",
      "Can you help me understand why you see it that way?"
    ]
  },
  example: {
    title:"Example",
    text:"Make the disagreement concrete. A specific case often reveals whether you are actually arguing about the same thing.",
    scripts:[
      "Can we take one concrete example?",
      "What would this look like in a real situation?",
      "Can you give me an example that best shows what you mean?"
    ]
  },
  milestone: {
    title:"Milestone",
    text:"Notice progress rather than demanding resolution. Find what has shifted, clarified or become shared.",
    scripts:[
      "What have we agreed on so far?",
      "Has anything become clearer since we started?",
      "What is one useful thing we can carry forward from this?"
    ]
  },
  purpose: {
    title:"Purpose",
    text:"Name what the conversation is for. Different purposes need different kinds of argument.",
    scripts:[
      "What are we actually trying to achieve here?",
      "Are we trying to persuade, decide something, or understand each other better?",
      "What would make this conversation worth having?"
    ]
  }
};

let clutchDragging = false;
let clutchAudioContext = null;

function feedback(kind="shift"){
  if(!state.clutchFeedback) return;
  if(navigator.vibrate){
    const pattern = kind === "reconnect" ? [12,20,18] : (kind === "disengage" ? 14 : 9);
    try{ navigator.vibrate(pattern); }catch(e){}
  }
  try{
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if(!AudioCtx) return;
    if(!clutchAudioContext) clutchAudioContext = new AudioCtx();
    if(clutchAudioContext.state === "suspended") clutchAudioContext.resume();
    const osc = clutchAudioContext.createOscillator();
    const gain = clutchAudioContext.createGain();
    const now = clutchAudioContext.currentTime;
    const freq = kind === "reconnect" ? 180 : (kind === "disengage" ? 120 : 260);
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(70, freq * .72), now + .035);
    gain.gain.setValueAtTime(.0001, now);
    gain.gain.exponentialRampToValueAtTime(.06, now + .004);
    gain.gain.exponentialRampToValueAtTime(.0001, now + .045);
    osc.connect(gain); gain.connect(clutchAudioContext.destination);
    osc.start(now); osc.stop(now + .05);
  }catch(e){}
}

function currentClutchInfo(){
  return clutchGears[state.clutchGear] || clutchGears.neutral;
}

function showClutchScript(){
  const box = document.getElementById("liveScript");
  const text = document.getElementById("clutchScriptText");
  if(!box || !text) return;
  const info = currentClutchInfo();
  if(!info.scripts.length){
    box.classList.add("hidden");
    return;
  }
  state.clutchScriptIndex = ((state.clutchScriptIndex % info.scripts.length) + info.scripts.length) % info.scripts.length;
  text.textContent = `“${info.scripts[state.clutchScriptIndex]}”`;
  box.classList.remove("hidden");
}

function updateClutchUI(){
  const device = document.getElementById("clutchDevice");
  const lever = document.getElementById("clutchLever");
  const leverInstruction = document.getElementById("leverInstruction");
  const status = document.getElementById("clutchStatus");
  const meaning = document.getElementById("clutchMeaning");
  if(!device || !lever || !status || !meaning) return;
  const gear = state.clutchGear || "neutral";
  if(!clutchDragging){
    device.className = `clutch-device gear-${gear}${state.clutchUnlocked ? " unlocked" : ""}`;
    const shifter = document.getElementById("shifter");
    if(shifter){ shifter.style.removeProperty("left"); shifter.style.removeProperty("top"); }
  } else {
    device.classList.toggle("unlocked", state.clutchUnlocked);
  }
  lever.classList.toggle("pressed", state.clutchUnlocked);
  lever.setAttribute("aria-pressed", String(state.clutchUnlocked));
  lever.setAttribute("aria-label", state.clutchUnlocked ? "Reconnect the clutch" : "Disengage the clutch");
  if(leverInstruction) leverInstruction.textContent = state.clutchUnlocked ? "Release" : "Press";
  const info = currentClutchInfo();
  if(state.clutchUnlocked){
    status.innerHTML = `<strong>Disengaged.</strong> Drag the shifter to Question, Example, Milestone or Purpose.`;
  }else if(gear === "neutral"){
    status.innerHTML = `<strong>Engaged in neutral.</strong> Press the clutch to pause the automatic reaction.`;
  }else{
    status.innerHTML = `<strong>${info.title} locked in.</strong> Reconnect to the conversation and try the words below.`;
  }
  meaning.innerHTML = `<strong>${info.title}</strong><br>${info.text}`;
  showClutchScript();
}

function toggleClutch(){
  state.clutchUnlocked = !state.clutchUnlocked;
  feedback(state.clutchUnlocked ? "disengage" : "reconnect");
  updateClutchUI();
}

function gearFromPoint(clientX, clientY){
  const device = document.getElementById("clutchDevice");
  if(!device) return {gear:"neutral", left:50, top:50};
  const r = device.getBoundingClientRect();
  let px = ((clientX - r.left) / r.width) * 100;
  let py = ((clientY - r.top) / r.height) * 100;
  px = Math.max(24, Math.min(76, px));
  py = Math.max(24, Math.min(76, py));
  const dx = px - 50, dy = py - 50;
  const distance = Math.hypot(dx,dy);
  if(distance < 9) return {gear:"neutral", left:50, top:50};
  if(Math.abs(dx) > Math.abs(dy)){
    return dx < 0 ? {gear:"example", left:28, top:50} : {gear:"milestone", left:72, top:50};
  }
  return dy < 0 ? {gear:"question", left:50, top:28} : {gear:"purpose", left:50, top:72};
}

function dragPosition(clientX, clientY){
  const device = document.getElementById("clutchDevice");
  const shifter = document.getElementById("shifter");
  if(!device || !shifter) return;
  const r = device.getBoundingClientRect();
  let px = ((clientX - r.left) / r.width) * 100;
  let py = ((clientY - r.top) / r.height) * 100;
  px = Math.max(28, Math.min(72, px));
  py = Math.max(28, Math.min(72, py));
  const dx = px - 50, dy = py - 50;
  if(Math.abs(dx) > Math.abs(dy)) py = 50; else px = 50;
  shifter.style.left = `${px}%`;
  shifter.style.top = `${py}%`;
}

function initClutch(){
  const lever = document.getElementById("clutchLever");
  const shifter = document.getElementById("shifter");
  const device = document.getElementById("clutchDevice");
  const toggle = document.getElementById("feedbackToggle");
  const next = document.getElementById("nextClutchScript");
  const copy = document.getElementById("copyClutchScript");
  if(!lever || !shifter || !device) return;

  lever.addEventListener("click", toggleClutch);

  shifter.addEventListener("pointerdown", (e)=>{
    e.preventDefault();
    if(!state.clutchUnlocked){
      const status = document.getElementById("clutchStatus");
      if(status) status.innerHTML = `<strong>Locked.</strong> Press the clutch first.`;
      feedback("reconnect");
      return;
    }
    clutchDragging = true;
    shifter.setPointerCapture?.(e.pointerId);
    device.classList.add("dragging");
    shifter.classList.add("dragging");
    dragPosition(e.clientX,e.clientY);
  });
  shifter.addEventListener("pointermove", (e)=>{
    if(!clutchDragging || !state.clutchUnlocked) return;
    e.preventDefault();
    dragPosition(e.clientX,e.clientY);
  });
  const finishDrag = (e)=>{
    if(!clutchDragging) return;
    clutchDragging = false;
    device.classList.remove("dragging");
    shifter.classList.remove("dragging");
    const chosen = gearFromPoint(e.clientX,e.clientY);
    const changed = chosen.gear !== state.clutchGear;
    state.clutchGear = chosen.gear;
    state.clutchScriptIndex = 0;
    if(changed) feedback("shift");
    updateClutchUI();
  };
  shifter.addEventListener("pointerup", finishDrag);
  shifter.addEventListener("pointercancel", finishDrag);

  device.addEventListener("pointerdown", (e)=>{
    if(e.target === shifter || !state.clutchUnlocked) return;
    e.preventDefault();
    const chosen = gearFromPoint(e.clientX,e.clientY);
    state.clutchGear = chosen.gear;
    state.clutchScriptIndex = 0;
    feedback("shift");
    updateClutchUI();
  });

  if(toggle){
    toggle.addEventListener("click",()=>{
      state.clutchFeedback = !state.clutchFeedback;
      toggle.setAttribute("aria-pressed", String(state.clutchFeedback));
      toggle.textContent = state.clutchFeedback ? "Sound on" : "Sound off";
      if(state.clutchFeedback) feedback("shift");
    });
  }
  if(next){
    next.addEventListener("click",()=>{
      const info = currentClutchInfo();
      if(!info.scripts.length) return;
      state.clutchScriptIndex = (state.clutchScriptIndex + 1) % info.scripts.length;
      feedback("shift");
      showClutchScript();
    });
  }
  if(copy){
    copy.addEventListener("click", async ()=>{
      const info = currentClutchInfo();
      if(!info.scripts.length) return;
      const text = info.scripts[state.clutchScriptIndex % info.scripts.length];
      try{
        await navigator.clipboard.writeText(text);
        copy.textContent = "Copied";
        feedback("shift");
        setTimeout(()=>copy.textContent="Copy words",1000);
      }catch(e){ copy.textContent = "Select the words"; }
    });
  }
  updateClutchUI();
}


let scenarioIndex=0;
function renderScenario(){
  const s=scenarios[scenarioIndex];
  document.getElementById("practiceTitle").textContent=s.title;
  document.getElementById("practiceStory").textContent=s.story;
  document.getElementById("practiceQuestions").classList.add("hidden");
  document.getElementById("revealQuestions").textContent="Reveal discussion questions";
}
document.getElementById("shuffleScenario").addEventListener("click",()=>{
  let next=scenarioIndex; while(next===scenarioIndex && scenarios.length>1) next=Math.floor(Math.random()*scenarios.length);
  scenarioIndex=next;renderScenario();
});
document.getElementById("revealQuestions").addEventListener("click",()=>{
  const box=document.getElementById("practiceQuestions");
  box.innerHTML="<ol>"+scenarios[scenarioIndex].qs.map(q=>`<li>${q}</li>`).join("")+"</ol>";
  box.classList.remove("hidden"); document.getElementById("revealQuestions").textContent="Questions revealed";
});

function resourceCard(r){
  return `<a class="resource" href="${r.url}" target="_blank" rel="noopener"><div class="meta">${r.type}</div><h3>${r.title}</h3><p>${r.desc}</p></a>`;
}
function renderResources(filter="all"){
  document.getElementById("storyResources").innerHTML=resources.filter(r=>r.cat==="story").map(resourceCard).join("");
  document.getElementById("toolkitResources").innerHTML=resources.filter(r=>filter==="all"||r.cat===filter).map(resourceCard).join("");
}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));
  renderResources(b.dataset.filter);
}));

function renderHistory(){
  const items=JSON.parse(localStorage.getItem("fsa_reflections")||"[]");
  const wrap=document.getElementById("history");
  if(!items.length){wrap.innerHTML='<p class="muted">Nothing saved yet. Reflections stay on this device.</p>';return;}
  wrap.innerHTML=items.slice().reverse().slice(0,8).map(x=>`<div class="history-item"><strong>${x.date}</strong><p>Understanding ${x.understand}/4 · Learned ${x.learned}/4 · Connected ${x.connected}/4</p>${x.note?`<p>${escapeHtml(x.note)}</p>`:""}</div>`).join("");
}
function escapeHtml(s){return s.replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]));}
document.getElementById("saveReflection").addEventListener("click",()=>{
  const x={
    date:new Date().toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"}),
    understand:+document.getElementById("understand").value,
    understood:+document.getElementById("understood").value,
    learned:+document.getElementById("learned").value,
    connected:+document.getElementById("connected").value,
    note:document.getElementById("reflectionNote").value.trim()
  };
  const items=JSON.parse(localStorage.getItem("fsa_reflections")||"[]"); items.push(x);
  localStorage.setItem("fsa_reflections",JSON.stringify(items.slice(-50)));
  document.getElementById("saveStatus").textContent="Saved on this device.";
  document.getElementById("reflectionNote").value="";
  renderHistory();
});
document.getElementById("clearHistory").addEventListener("click",()=>{localStorage.removeItem("fsa_reflections");renderHistory();});
document.getElementById("resetBtn").addEventListener("click",()=>{state.readiness={};state.selectedType=null;state.stuckKey=null;state.clutchGear="neutral";state.clutchUnlocked=false;state.clutchScriptIndex=0;renderReadiness();updateClutchUI();go("home");});

renderReadiness();
renderIntentions();
renderStuck();
initClutch();
renderScenario();
renderResources();
renderHistory();

if("serviceWorker" in navigator){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
}
