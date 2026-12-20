(() => {
  const scenes = [...document.querySelectorAll(".scene")];
  const labels = ["INTRODUCTION","THE PEOPLE","EMPLOYEE PORTAL","HIDDEN MODIFICATION","DORMANT PERIOD","TRIGGER EVENT","INCIDENT IMPACT","INVESTIGATION"];
  let current = 0;
  const $ = id => document.getElementById(id);
  function showScene(index) {
    current = Math.max(0, Math.min(scenes.length - 1, index));
    scenes.forEach((scene, i) => scene.classList.toggle("active", i === current));
    $("sceneLabel").textContent = labels[current];
    $("sceneNumber").textContent = `${String(current + 1).padStart(2,"0")} / ${String(scenes.length).padStart(2,"0")}`;
    $("progressFill").style.width = `${((current + 1) / scenes.length) * 100}%`;
    $("prevScene").disabled = current === 0;
    $("nextScene").disabled = current === scenes.length - 1;
    window.scrollTo({top:0,behavior:"smooth"});
  }
  function next(){showScene(current + 1)}
  function previous(){showScene(current - 1)}
  document.querySelectorAll("[data-next]").forEach(button => button.addEventListener("click", next));
  $("prevScene").addEventListener("click", previous);
  $("nextScene").addEventListener("click", next);
  $("loginForm").addEventListener("submit", event => { event.preventDefault(); toast("Demo identity accepted — no credentials were transmitted."); next(); });
  $("presenterToggle").addEventListener("click", togglePanel);
  $("closePresenter").addEventListener("click", togglePanel);
  $("panelNext").addEventListener("click", next);
  $("panelRestart").addEventListener("click", () => { if(window.resetSimulation) window.resetSimulation(); showScene(0); togglePanel(false); });
  $("fullscreenButton").addEventListener("click", async () => {
    try { if(!document.fullscreenElement) await document.documentElement.requestFullscreen(); else await document.exitFullscreen(); }
    catch { toast("Fullscreen is unavailable in this browser."); }
  });
  $("restartButton").addEventListener("click", () => { if(window.resetSimulation) window.resetSimulation(); showScene(0); });
  function togglePanel(force) {
    const panel = $("presenterPanel");
    const open = typeof force === "boolean" ? force : !panel.classList.contains("open");
    panel.classList.toggle("open", open); panel.setAttribute("aria-hidden", String(!open));
  }
  let toastTimer;
  function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2400);}
  window.showScene = showScene; window.nextScene = next; window.showToast = toast;
  document.addEventListener("keydown", event => {
    if(event.target.matches("input,textarea,select")) return;
    if(event.key.toLowerCase()==="p"){togglePanel();return;}
    if(event.key.toLowerCase()==="f"){$("fullscreenButton").click();return;}
    if(event.key==="Escape"){togglePanel(false);return;}
    if(event.key==="ArrowRight")next();
    if(event.key==="ArrowLeft")previous();
  });
  function updateClock(){ $("clock").textContent = new Date().toLocaleTimeString([], {hour12:false}); }
  updateClock(); setInterval(updateClock,1000);
  showScene(0);
})();
