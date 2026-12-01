// Replace this with your deployed Render backend URL. Never put your API key here.
const API_BASE_URL = "https://kartar-ai-backend.onrender.com";

const $ = (id) => document.getElementById(id);
const messagesEl = $("messages");
const input = $("promptInput");
const sendBtn = $("sendBtn");
const welcome = $("welcome");
const historyKey = "kartar-ai-history-v1";
let messages = [];
let mode = "chat";
let busy = false;

const modeNames = {chat:"AI Assistant",study:"Study helper",code:"Coding assistant",write:"Writing studio",translate:"Translator"};
function loadHistory(){try{return JSON.parse(localStorage.getItem(historyKey)||"[]")}catch{return []}}
function saveHistory(){localStorage.setItem(historyKey,JSON.stringify(messages.slice(-40)));renderHistory()}
function renderHistory(){
  const list=$("historyList"); list.innerHTML="";
  const titles=loadHistory().filter(m=>m.role==="user").slice(-8).reverse();
  titles.forEach((m,i)=>{const b=document.createElement("button");b.className="history-item";b.textContent="• "+m.content.slice(0,34);b.onclick=()=>{messages=loadHistory();renderMessages();};list.appendChild(b)});
}
function addMessage(role,content){
  messages.push({role,content});
  const wrap=document.createElement("div");wrap.className="message "+role;
  const icon=document.createElement("div");icon.className="message-icon";icon.textContent=role==="user"?"You":"K";
  const body=document.createElement("div");body.className="bubble";body.textContent=content;
  wrap.append(icon,body);
  if(role==="assistant"){
    const actions=document.createElement("div");actions.className="bubble-actions";
    const copy=document.createElement("button");copy.className="copy-btn";copy.textContent="▢ Copy response";
    copy.onclick=async()=>{try{await navigator.clipboard.writeText(content);copy.textContent="✓ Copied"}catch{copy.textContent="Select and copy"}};
    actions.append(copy);body.append(actions);
  }
  messagesEl.append(wrap);welcome.style.display="none";wrap.scrollIntoView({behavior:"smooth",block:"end"});
}
function renderMessages(){messagesEl.innerHTML="";welcome.style.display=messages.length?"none":"block";messages.forEach(m=>addMessage(m.role,m.content))}
function setMode(next){mode=next;$("modeTitle").textContent=modeNames[mode]||modeNames.chat;document.querySelectorAll(".side-link").forEach(b=>b.classList.toggle("active",b.dataset.mode===mode));input.placeholder=mode==="translate"?"Paste text to translate...":"Message KARTAR AI...";closeMenu()}
function closeMenu(){$("sidebar").classList.remove("open");$("scrim").classList.remove("show")}
async function send(text){
  const prompt=(text??input.value).trim();if(!prompt||busy)return;
  input.value="";input.style.height="auto";
  addMessage("user",prompt);messages.push({role:"user",content:prompt});saveHistory();
  busy=true;sendBtn.disabled=true;sendBtn.textContent="…";
  const loading=document.createElement("div");loading.className="message";loading.innerHTML='<div class="message-icon">K</div><div class="bubble typing">KARTAR AI is thinking…</div>';messagesEl.append(loading);loading.scrollIntoView({behavior:"smooth"});
  const modeInstructions={chat:"Answer helpfully and clearly.",study:"Act as a patient study tutor. Explain step by step with simple examples.",code:"Act as an expert programming assistant. Explain code and provide correct, readable examples.",write:"Act as a writing assistant. Produce polished, natural writing and explain choices when useful.",translate:"Act as a careful translator. Preserve meaning and tone. If the target language is unclear, ask which language."};
  try{
    if(API_BASE_URL.includes("YOUR-BACKEND-NAME"))throw new Error("Setup needed: add your Render backend URL in frontend/app.js.");
    const response=await fetch(API_BASE_URL.replace(/\/$/,"")+"/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:messages.slice(-12),mode,instructions:modeInstructions[mode]})});
    const data=await response.json();
    if(!response.ok)throw new Error(data.error||"The AI server returned an error.");
    loading.remove();addMessage("assistant",data.reply||"I couldn't generate a reply.");messages.push({role:"assistant",content:data.reply||""});saveHistory();
  }catch(err){loading.remove();addMessage("assistant","⚠️ "+err.message)}
  finally{busy=false;sendBtn.disabled=false;sendBtn.textContent="↑";input.focus()}
}
sendBtn.addEventListener("click",()=>send());
input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}});
input.addEventListener("input",()=>{input.style.height="auto";input.style.height=Math.min(input.scrollHeight,150)+"px"});
$("newChat").onclick=()=>{messages=[];messagesEl.innerHTML="";welcome.style.display="block";saveHistory();closeMenu()};
$("clearHistory").onclick=()=>{if(confirm("Clear saved chat history on this device?")){messages=[];localStorage.removeItem(historyKey);messagesEl.innerHTML="";welcome.style.display="block";renderHistory()}};
$("themeBtn").onclick=()=>{document.body.classList.toggle("light");localStorage.setItem("kartar-theme",document.body.classList.contains("light")?"light":"dark")};
if(localStorage.getItem("kartar-theme")==="light")document.body.classList.add("light");
document.querySelectorAll(".side-link").forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
document.querySelectorAll(".suggestion").forEach(b=>b.onclick=()=>send(b.dataset.prompt));
$("menuBtn").onclick=()=>{$("sidebar").classList.add("open");$("scrim").classList.add("show")};
$("scrim").onclick=closeMenu;
messages=loadHistory();renderMessages();renderHistory();
