const question = document.getElementById("question");
const status = document.getElementById("status");
async function capture() {
  status.textContent = "Looking for the visible question…";
  try {
    const [tab] = await chrome.tabs.query({active:true,currentWindow:true});
    if (!tab || !tab.url || !/educake\\.co\\.uk/i.test(tab.url)) {
      status.textContent = "Open an EduCake page first, or paste a question into the box.";
      return;
    }
    const results = await chrome.scripting.executeScript({target:{tabId:tab.id},func:() => {
      const clean = s => (s || "").replace(/\\s+/g," ").trim();
      const selectors = ["[class*='question' i]","[id*='question' i]","[class*='quiz' i]","main","[role='main']"];
      let candidates = [];
      for (const sel of selectors) document.querySelectorAll(sel).forEach(el => {
        const text = clean(el.innerText);
        if (text.length > 15 && text.length < 5000) candidates.push({text,score:(/question|answer|choose|select|explain/i.test(text)?2:0) + (el.matches("main,[role='main']")?1:0)});
      });
      candidates.sort((a,b)=>b.score-a.score || a.text.length-b.text.length);
      const selected = clean(window.getSelection()?.toString());
      return selected.length > 10 ? selected : (candidates[0]?.text || clean(document.body.innerText).slice(0,3000));
    }});
    question.value = results?.[0]?.result || "";
    status.textContent = question.value ? "Question captured. Check it before sending." : "Couldn't find question text. Select it on the page or paste it here.";
  } catch (e) { status.textContent = "Capture failed. Try selecting the question and copying it manually."; }
}
document.getElementById("capture").addEventListener("click",capture);
document.getElementById("copy").addEventListener("click",async()=>{
  if(!question.value.trim()){status.textContent="Nothing to copy yet.";return;}
  await navigator.clipboard.writeText(question.value);status.textContent="Question copied.";
});
document.getElementById("explain").addEventListener("click",()=>{
  const q=question.value.trim();
  if(!q){status.textContent="Capture or paste a question first.";return;}
  const prompt="Help me learn how to answer this EduCake question. Explain the relevant concept, show the steps and reasoning, then guide me to write my own answer. Do not submit anything or pretend to be me.\n\nQuestion text:\n"+q;
  chrome.tabs.create({url:"https://chatgpt.com/?q="+encodeURIComponent(prompt)});
});
capture();