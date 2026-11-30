
window.onload = function () {
  const lastUpdated = parseInt(localStorage.getItem("lastUpdated"), 10);
  const now = Date.now();
  const UPDATE_INTERVAL = 7 * 24 * 60 * 60 * 1000;
    if (lastUpdated === null) {
    localStorage.setItem("lastUpdated", now.toString());
    return; // Exit here. Do not show the warning.
  }
  if (now - lastUpdated > UPDATE_INTERVAL) {
document.getElementById('updateWarn').classList.remove("hidden");
showToast('New Analytics Update Avaliable!');
injectThreat({
title:"",
sev:"high",
tip:"PLease update NDSP for better and safer experience! CRITICAL ",
onAction:"showSection('aiSection')"
});
  }
}
document.addEventListener("DOMContentLoaded", () => {
  initChecklistTouchReorder();
  refreshAppFilesList();
});


document.addEventListener("DOMContentLoaded",()=>{
const advSecurityState= localStorage.getItem("AdvSecurityEnabled");
const appLockState= localStorage.getItem("appLockEnabled");
if(advSecurityState===null || advSecurityState==="false") {
injectThreat({
title:"Advanced Security is Off",
sev:"med",
tip:"Enable now for screenshot/recording protection",
onAction:"showSection('lockSection')"
});
}
if(appLockState===null || appLockState==="false") {
injectThreat({
title:"App Protection is Off",
sev:"med",
tip:"Anyone can open Notefull on your device. Consider enabling App Lock",
onAction:"showSection('lockSection')"
});
}
});
function formatDate(date) {
   date = new Date(date);
  

  const options = { day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit" };
  return date.toLocaleString("en-US", options);

}

document.addEventListener("DOMContentLoaded", () => {
  const appLockToggle = document.getElementById("appLock");
  const appLockState = localStorage.getItem("appLockEnabled");
  if (appLockToggle) {
    if (appLockState === null || appLockState === "false") {
      appLockToggle.checked = false;
    } else {
      appLockToggle.checked = true;
    }
    const status = document.getElementById("appLockStatus");
    if (status) {
      status.innerText = appLockToggle.checked
        ? "🔐 App Lock is ON"
        : "🔓 App Lock is OFF";
    }
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const advSecurity = document.getElementById("advSecurity");
  const advSecurityState = localStorage.getItem("AdvSecurityEnabled");
  if (advSecurity) {
    if (advSecurityState === null || advSecurityState === "false") {
      advSecurity.checked = false;
    } else {
      advSecurity.checked = true;
    }
    const status = document.getElementById("advSecurityStatus");
    if (status) {
      status.innerText = advSecurity.checked
        ? "🔐 Advanced Security is ON"
        : "🔓 Advanced Security is OFF";
    }
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const advSecurity = document.getElementById("aiToggle");
  const advSecurityState = localStorage.getItem("DisbalkeAIAuto");
  if (advSecurity) {
    if (advSecurityState === null || advSecurityState === "false") {
      advSecurity.checked = false;
    } else {
      advSecurity.checked = true;
    }
    
  }
});
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".container").forEach((section) => {
    section.classList.add("hidden");
  });
  showSection("combinedContainer");
  displayDeletedNotes();
  displayDeletedLists();
  syncDataWithUpdates();
rescheduleAllActiveReminders();
});
document.addEventListener("DOMContentLoaded", function () {
  startAiScan();
  });
function closeModal(modal) {
  const modalId = document.getElementById(modal);
  modalId.classList.add('hidden');
}

function syncAiVisibility() {

  const disabled = localStorage.getItem('DisbalkeAIAuto') === 'true';

  document.querySelectorAll('.ai-feature').forEach(el => {
    el.classList.toggle('invisible', disabled);
  });
  
  if (disabled === true)  {
     document.getElementById('ndspb').classList.remove('hidden');
} else {
       document.getElementById('ndspb').classList.add('hidden');
}
}

document.addEventListener('DOMContentLoaded', syncAiVisibility);


document.addEventListener("DOMContentLoaded", function () {
  const saved = localStorage.getItem('mode') || 'balanced';
  const options = document.querySelectorAll('.mode-option');
  options.forEach(opt => {
    const label = opt.querySelector('label').textContent.trim().toLowerCase();
    if (label === saved) opt.querySelector('input').checked = true;
  });
  document.getElementById('modeStatus').textContent =
    'Current Mode: ' + saved.charAt(0).toUpperCase() + saved.slice(1);
  localStorage.setItem('mode', saved);
});


/**
 * Unified Coordinator: Clears once, runs active filters, 
 * and centrally controls the #noItems empty state.
 */
function renderItems(filter = 'all') {
  const container = document.getElementById('itemsContainer');
  const noItemsMessage = document.getElementById('noItems');
  if (!container) return;

  // 1. Single atomic wipe before populating
  container.innerHTML = "";

  // 2. Selectively render based on the active tab/filter
  if (filter === 'all' || filter === 'notes') {
    displayNotes();
  }
  if (filter === 'all' || filter === 'lists') {
    displayLists();
  }
  if (filter === 'all' || filter === 'shared') {
    displaysharedLists();
  }

  if (container.children.length === 0) {
    noItemsMessage?.classList.remove('hidden');
  } else {
    noItemsMessage?.classList.add('hidden');
  }
}

