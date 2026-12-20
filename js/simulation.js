(() => {
  const $ = id => document.getElementById(id);
  const originalFiles = [
    {name:"Project_Atlas_Design.docx",kind:"DOC",status:"available"},
    {name:"Client_Deployment_Plan.pdf",kind:"PDF",status:"available"},
    {name:"Q4_Financial_Summary.xlsx",kind:"XLS",status:"available"},
    {name:"Employee_Onboarding.docx",kind:"DOC",status:"available"},
    {name:"Network_Asset_Register.csv",kind:"CSV",status:"available"},
    {name:"Product_Roadmap_2027.pdf",kind:"PDF",status:"available"}
  ];
  let files = structuredCloneSafe(originalFiles);
  let changeRecorded = false, terminated = false, managerLogin = false, activated = false, day = 1, autoTimer = null;
  function structuredCloneSafe(value){return JSON.parse(JSON.stringify(value));}
  function renderFiles(){
    $("fileRows").innerHTML = files.map(file => `<div class="file-row ${file.status==="deleted"?"deleted":""}"><span class="file-icon">▤</span><span>${file.name}</span><span class="file-state">${file.status==="deleted"?"UNAVAILABLE":"AVAILABLE"}</span></div>`).join("");
    $("deletedCount").textContent = `${files.filter(f=>f.status==="deleted").length} / ${files.length}`;
    $("fileState").textContent = activated ? "INCIDENT / SIMULATED LOSS" : "BEFORE INCIDENT";
  }
  function recordChange(){
    if(changeRecorded){window.showToast("The simulated change is already recorded.");return;}
    changeRecorded=true;
    $("changeStatus").textContent="UNAUTHORIZED CHANGE RECORDED";
    $("changeStatus").style.color="var(--amber)";
    window.showToast("Simulated configuration change recorded in this browser.");
  }
  function updateTimeline(){
    $("timelineDay").textContent=`DAY ${String(day).padStart(2,"0")} — ${day===1?"CHANGE RECORDED":day===3?"EMPLOYMENT TERMINATED":day>=5?"MANAGER LOGIN EVENT":"MONITORING NORMAL"}`;
    $("timeDisplay").textContent=`${String((day-1)*24).padStart(2,"0")}:00`;
    $("timelineProgress").style.width=`${Math.min(100,(day-1)/4*100)}%`;
    $("pointTerm").classList.toggle("done",terminated);
    $("pointLogin").classList.toggle("done",managerLogin);
    $("pointTrigger").classList.toggle("done",activated);
    const messages={
      1:["DAY 01 · 09:14","Unauthorized workflow modification recorded. Logic remains dormant."],
      2:["DAY 02 · 17:30","Routine monitoring reports no visible disruption."],
      3:["DAY 03 · 16:45","HR records Alex Morgan's employment termination. The fictional payload is now armed."],
      4:["DAY 04 · 08:00","The system remains quiet. No trigger has completed."],
      5:["DAY 05 · 09:02","Richard Hayes signs in. The second condition is now satisfied."]
    };
    const msg=messages[Math.min(day,5)];
    $("timelineEvent").innerHTML=`<span class="event-dot"></span><div><b>${msg[0]}</b><p>${msg[1]}</p></div>`;
    if(day>=3) terminated=true;
    if(day>=5) managerLogin=true;
  }
  function advance(){
    if(day<5){day++;updateTimeline();window.showToast(`Timeline advanced to Day ${day}.`);}
    else {terminated=true;managerLogin=true;updateTimeline();window.showToast("Both conditions are ready. Continue to the trigger scene.");}
  }
  function runTrigger(){
    if(activated){window.showToast("The incident has already been simulated.");return;}
    terminated=true;managerLogin=true;
    $("conditionOne").classList.add("satisfied");
    $("conditionOne").querySelector(".condition-state").textContent="SATISFIED";
    $("conditionTwo").classList.add("satisfied");
    $("conditionTwo").querySelector(".condition-state").textContent="SATISFIED";
    $("triggerResult").classList.add("activated");
    $("triggerResult").innerHTML='<div class="result-symbol">⚠</div><h3>LOGIC BOMB ACTIVATED</h3><p>Both fictional trigger conditions are satisfied. Browser simulation payload executed.</p>';
    activated=true;
    files=files.map(file=>({...file,status:"deleted"}));
    renderFiles();
    window.showToast("Incident simulated. No device files were changed.");
    $("runTrigger").textContent="INCIDENT TRIGGERED";
    $("runTrigger").disabled=true;
    $("runTrigger").style.opacity=".55";
  }
  function restore(){
    files=structuredCloneSafe(originalFiles);renderFiles();
    $("restoreStatus").textContent="BACKUP RESTORED — DEMO RECORDS AVAILABLE";
    $("restoreStatus").classList.add("success");
    $("finalMessage").style.display="block";
    window.showToast("Demo data restored from the in-memory backup.");
  }
  function reset(){
    clearInterval(autoTimer);autoTimer=null;
    files=structuredCloneSafe(originalFiles);changeRecorded=false;terminated=false;managerLogin=false;activated=false;day=1;
    $("changeStatus").textContent="NO CHANGE DEPLOYED";$("changeStatus").style.color="";
    $("conditionOne").classList.remove("satisfied");$("conditionTwo").classList.remove("satisfied");
    $("conditionOne").querySelector(".condition-state").textContent="PENDING";
    $("conditionTwo").querySelector(".condition-state").textContent="PENDING";
    $("triggerResult").classList.remove("activated");
    $("triggerResult").innerHTML='<div class="result-symbol">⌁</div><h3>Awaiting trigger conditions</h3><p>Advance the timeline or use the presenter controls to run the incident.</p>';
    $("runTrigger").disabled=false;$("runTrigger").textContent="SIMULATE MANAGER LOGIN →";$("runTrigger").style.opacity="";
    $("restoreStatus").textContent="Waiting for recovery action.";$("restoreStatus").classList.remove("success");
    $("finalMessage").style.display="";
    updateTimeline();renderFiles();
  }
  $("plantButton").addEventListener("click",recordChange);
  $("advanceTime").addEventListener("click",advance);
  $("runTrigger").addEventListener("click",runTrigger);
  $("restoreButton").addEventListener("click",restore);
  $("panelTrigger").addEventListener("click",()=>{runTrigger();window.showScene(6);});
  $("panelRestore").addEventListener("click",restore);
  $("autoTimeline").addEventListener("click",()=>{
    if(autoTimer){clearInterval(autoTimer);autoTimer=null;$("autoTimeline").textContent="PLAY TIMELINE";return;}
    $("autoTimeline").textContent="PAUSE TIMELINE";
    autoTimer=setInterval(()=>{if(day<5){advance();}else{clearInterval(autoTimer);autoTimer=null;$("autoTimeline").textContent="PLAY TIMELINE";}},1000);
  });
  window.resetSimulation=reset;
  updateTimeline();renderFiles();
})();
