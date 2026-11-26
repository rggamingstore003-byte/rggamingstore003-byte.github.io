/* =========================================================
   HETAUDA GAMING ZONE
   6 MACHINE TIMER + OWNER LOCK
   OWNER PIN: 0707
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =======================================================
     OWNER SETTINGS
  ======================================================= */

  const OWNER_PIN = "0707";

  let ownerUnlocked =
    sessionStorage.getItem("HGTZ_OWNER_UNLOCKED") === "true";


  /* =======================================================
     MACHINE DATABASE
  ======================================================= */

  const machines = [

    {
      id: "PC-01",
      name: "PC 01",
      type: "PC",
      icon: "🖥️",
      customer: "",
      running: false,
      startedAt: null,
      elapsed: 0
    },

    {
      id: "PC-02",
      name: "PC 02",
      type: "PC",
      icon: "🖥️",
      customer: "",
      running: false,
      startedAt: null,
      elapsed: 0
    },

    {
      id: "PC-03",
      name: "PC 03",
      type: "PC",
      icon: "🖥️",
      customer: "",
      running: false,
      startedAt: null,
      elapsed: 0
    },

    {
      id: "PS5-01",
      name: "PS5 Slim",
      type: "PS5",
      icon: "🎮",
      customer: "",
      running: false,
      startedAt: null,
      elapsed: 0
    },

    {
      id: "PS5-02",
      name: "PS5 Disk",
      type: "PS5",
      icon: "🎮",
      customer: "",
      running: false,
      startedAt: null,
      elapsed: 0
    },

    {
      id: "WHEEL-01",
      name: "WHEEL 01",
      type: "RACING",
      icon: "🏎️",
      customer: "",
      running: false,
      startedAt: null,
      elapsed: 0
    }

  ];


  /* =======================================================
     ELEMENTS
  ======================================================= */

  const machineGrid =
    document.getElementById("machineGrid");

  const totalMachines =
    document.getElementById("totalMachines");

  const activeMachines =
    document.getElementById("activeMachines");

  const availableMachines =
    document.getElementById("availableMachines");

  const toast =
    document.getElementById("toast");

  const toastMessage =
    document.getElementById("toastMessage");

  const ownerLogin =
    document.getElementById("ownerLogin");

  const ownerPinInput =
    document.getElementById("ownerPinInput");

  const ownerLoginBtn =
    document.getElementById("ownerLoginBtn");

  const ownerError =
    document.getElementById("ownerError");


  /* =======================================================
     STORAGE
  ======================================================= */

  const STORAGE_KEY =
    "HGTZ_GAMING_TIMER_V2";


  /* =======================================================
     LOAD DATA
  ======================================================= */

  function loadData() {

    try {

      const saved =
        localStorage.getItem(STORAGE_KEY);

      if (!saved) return;

      const data =
        JSON.parse(saved);

      if (!Array.isArray(data)) return;

      data.forEach(savedMachine => {

        const machine =
          machines.find(
            m => m.id === savedMachine.id
          );

        if (!machine) return;

        machine.customer =
          typeof savedMachine.customer === "string"
            ? savedMachine.customer
            : "";

        machine.running =
          savedMachine.running === true;

        machine.startedAt =
          Number(savedMachine.startedAt) || null;

        machine.elapsed =
          Number(savedMachine.elapsed) || 0;

      });

    } catch (error) {

      console.error(
        "HGTZ storage error:",
        error
      );

    }

  }


  /* =======================================================
     SAVE DATA
  ======================================================= */

  function saveData() {

    try {

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(machines)
      );

    } catch (error) {

      console.error(
        "HGTZ save error:",
        error
      );

    }

  }


  /* =======================================================
     TIME FORMAT
  ======================================================= */

  function formatTime(seconds) {

    seconds =
      Math.max(
        0,
        Math.floor(seconds)
      );

    const hours =
      Math.floor(seconds / 3600);

    const minutes =
      Math.floor(
        (seconds % 3600) / 60
      );

    const secs =
      seconds % 60;

    return (
      String(hours).padStart(2, "0") +
      ":" +
      String(minutes).padStart(2, "0") +
      ":" +
      String(secs).padStart(2, "0")
    );

  }


  /* =======================================================
     LIVE ELAPSED TIME
  ======================================================= */

  function getElapsed(machine) {

    let seconds =
      Number(machine.elapsed) || 0;

    if (
      machine.running &&
      machine.startedAt
    ) {

      seconds +=
        (
          Date.now() -
          machine.startedAt
        ) / 1000;

    }

    return seconds;

  }


  /* =======================================================
     ESCAPE HTML
  ======================================================= */

  function escapeHTML(value) {

    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  }


  /* =======================================================
     TOAST
  ======================================================= */

  let toastTimer = null;

  function showToast(message) {

    if (
      !toast ||
      !toastMessage
    ) {
      return;
    }

    toastMessage.textContent =
      message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer =
      setTimeout(() => {

        toast.classList.remove("show");

      }, 2500);

  }


  /* =======================================================
     OWNER LOGIN
     PIN REQUIRED ONCE PER BROWSER SESSION
  ======================================================= */

  function showOwnerLogin() {

    if (ownerUnlocked) {
      return;
    }

    if (!ownerLogin) {
      return;
    }

    ownerLogin.classList.add("show");

    if (ownerError) {
      ownerError.textContent = "";
    }

    if (ownerPinInput) {

      ownerPinInput.value = "";

      setTimeout(() => {

        ownerPinInput.focus();

      }, 150);

    }

  }


  function unlockOwner() {

    ownerUnlocked = true;

    sessionStorage.setItem(
      "HGTZ_OWNER_UNLOCKED",
      "true"
    );

    if (ownerLogin) {

      ownerLogin.classList.remove(
        "show"
      );

    }

    if (ownerPinInput) {
      ownerPinInput.value = "";
    }

    if (ownerError) {
      ownerError.textContent = "";
    }

    showToast(
      "OWNER MODE UNLOCKED"
    );

  }


  function checkOwnerPin() {

    if (ownerUnlocked) {
      return;
    }

    if (!ownerPinInput) {
      return;
    }

    const enteredPin =
      ownerPinInput.value.trim();

    if (enteredPin === OWNER_PIN) {

      unlockOwner();

      return;

    }

    if (ownerError) {

      ownerError.textContent =
        "❌ INCORRECT OWNER PIN";

    }

    ownerPinInput.value = "";

    ownerPinInput.classList.remove(
      "shake"
    );

    void ownerPinInput.offsetWidth;

    ownerPinInput.classList.add(
      "shake"
    );

    setTimeout(() => {

      ownerPinInput.classList.remove(
        "shake"
      );

      ownerPinInput.focus();

    }, 450);

  }


  /* =======================================================
     OWNER LOGIN BUTTON
  ======================================================= */

  if (ownerLoginBtn) {

    ownerLoginBtn.addEventListener(
      "click",
      checkOwnerPin
    );

  }


  /* =======================================================
     ENTER KEY FOR PIN
  ======================================================= */

  if (ownerPinInput) {

    ownerPinInput.addEventListener(
      "keydown",
      event => {

        if (event.key === "Enter") {

          event.preventDefault();

          checkOwnerPin();

        }

      }
    );

  }


  /* =======================================================
     GLOBAL OWNER MODE FUNCTION
     SUPPORTS OLD HTML onclick="openOwnerMode()"
  ======================================================= */

  window.openOwnerMode = function () {

    showOwnerLogin();

  };


  /* =======================================================
     CTRL + SHIFT + O
     OPEN OWNER LOGIN
  ======================================================= */

  document.addEventListener(
    "keydown",
    event => {

      if (
        event.ctrlKey &&
        event.shiftKey &&
        event.key.toLowerCase() === "o"
      ) {

        event.preventDefault();

        showOwnerLogin();

      }

    }
  );


  /* =======================================================
     RENDER MACHINES
  ======================================================= */

  function renderMachines() {

    if (!machineGrid) {
      return;
    }

    machineGrid.innerHTML = "";

    machines.forEach(machine => {

      const card =
        document.createElement("article");

      card.className =
        "machine-card";

      if (machine.running) {

        card.classList.add(
          "active"
        );

      }

      const elapsed =
        getElapsed(machine);

      const typeName =
        machine.type === "RACING"
          ? "RACING"
          : machine.type;


      card.innerHTML = `

        <div class="machine-header">

          <div class="machine-name">

            <div class="machine-icon">
              ${machine.icon}
            </div>

            <div>

              <div class="machine-title">
                ${escapeHTML(machine.name)}
              </div>

              <div class="machine-type">
                ${typeName}
              </div>

            </div>

          </div>


          <div class="
            machine-status
            ${machine.running
              ? "using"
              : "available"}
          ">

            <span></span>

            ${
              machine.running
                ? "IN USE"
                : "AVAILABLE"
            }

          </div>

        </div>


        <label class="input-label">
          CUSTOMER NAME
        </label>


        <input
          class="customer-input"
          data-id="${machine.id}"
          type="text"
          autocomplete="off"
          placeholder="Enter customer name..."
          value="${escapeHTML(machine.customer)}"
        />


        <div class="timer-box">

          <div class="timer">
            ${formatTime(elapsed)}
          </div>

          <div class="customer-display">

            ${
              machine.running
                ? (
                    machine.customer.trim()
                      ? "Playing: " +
                        escapeHTML(machine.customer)
                      : "Customer name not entered"
                  )
                : "Ready for next customer"
            }

          </div>

        </div>


        <div class="machine-buttons">

          <button
            class="btn btn-start"
            data-action="start"
            data-id="${machine.id}"
            ${machine.running ? "disabled" : ""}
          >
            ▶ START
          </button>


          <button
            class="btn btn-stop"
            data-action="stop"
            data-id="${machine.id}"
            ${!machine.running ? "disabled" : ""}
          >
            ■ STOP
          </button>


          <button
            class="btn btn-reset"
            data-action="reset"
            data-id="${machine.id}"
          >
            ↻ RESET
          </button>

        </div>

      `;

      machineGrid.appendChild(
        card
      );

    });

    updateStats();

  }


  /* =======================================================
     UPDATE DASHBOARD
  ======================================================= */

  function updateStats() {

    const active =
      machines.filter(
        machine => machine.running
      ).length;

    const available =
      machines.length - active;

    if (totalMachines) {

      totalMachines.textContent =
        machines.length;

    }

    if (activeMachines) {

      activeMachines.textContent =
        active;

    }

    if (availableMachines) {

      availableMachines.textContent =
        available;

    }

  }


  /* =======================================================
     START MACHINE
  ======================================================= */

  function startMachine(machine) {

    if (!ownerUnlocked) {

      showOwnerLogin();

      return;

    }

    if (machine.running) {

      showToast(
        `${machine.name} is already running`
      );

      return;

    }

    if (!machine.customer.trim()) {

      showToast(
        `Enter customer name for ${machine.name}`
      );

      const input =
        document.querySelector(
          `.customer-input[data-id="${machine.id}"]`
        );

      if (input) {
        input.focus();
      }

      return;

    }

    machine.running = true;

    machine.startedAt =
      Date.now();

    saveData();

    renderMachines();

    showToast(
      `${machine.name} started • ${machine.customer}`
    );

  }


  /* =======================================================
     STOP MACHINE
  ======================================================= */

  function stopMachine(machine) {

    if (!ownerUnlocked) {

      showOwnerLogin();

      return;

    }

    if (!machine.running) {
      return;
    }

    machine.elapsed =
      getElapsed(machine);

    machine.running =
      false;

    machine.startedAt =
      null;

    saveData();

    renderMachines();

    showToast(
      `${machine.name} session stopped`
    );

  }


  /* =======================================================
     RESET MACHINE
  ======================================================= */

  function resetMachine(machine) {

    if (!ownerUnlocked) {

      showOwnerLogin();

      return;

    }

    const elapsed =
      getElapsed(machine);

    if (
      machine.running &&
      elapsed > 0
    ) {

      const confirmed =
        window.confirm(
          `${machine.name} is currently running.\n\nReset this session?`
        );

      if (!confirmed) {
        return;
      }

    }

    machine.customer = "";

    machine.running = false;

    machine.startedAt = null;

    machine.elapsed = 0;

    saveData();

    renderMachines();

    showToast(
      `${machine.name} has been reset`
    );

  }


  /* =======================================================
     MACHINE BUTTON EVENTS
  ======================================================= */

  if (machineGrid) {

    machineGrid.addEventListener(
      "click",
      event => {

        const button =
          event.target.closest("button");

        if (!button) {
          return;
        }

        const id =
          button.dataset.id;

        const action =
          button.dataset.action;

        const machine =
          machines.find(
            m => m.id === id
          );

        if (!machine) {
          return;
        }

        if (action === "start") {

          startMachine(machine);

        }

        else if (action === "stop") {

          stopMachine(machine);

        }

        else if (action === "reset") {

          resetMachine(machine);

        }

      }
    );


    /* =====================================================
       CUSTOMER INPUT
    ===================================================== */

    machineGrid.addEventListener(
      "input",
      event => {

        if (
          !event.target.classList.contains(
            "customer-input"
          )
        ) {
          return;
        }

        const id =
          event.target.dataset.id;

        const machine =
          machines.find(
            m => m.id === id
          );

        if (!machine) {
          return;
        }

        machine.customer =
          event.target.value;

        saveData();

        const card =
          event.target.closest(
            ".machine-card"
          );

        if (!card) {
          return;
        }

        const display =
          card.querySelector(
            ".customer-display"
          );

        if (
          display &&
          machine.running
        ) {

          display.textContent =
            machine.customer.trim()
              ? "Playing: " +
                machine.customer
              : "Customer name not entered";

        }

      }
    );

  }


  /* =======================================================
     LIVE TIMER
  ======================================================= */

  setInterval(() => {

    machines.forEach(machine => {

      const input =
        document.querySelector(
          `.customer-input[data-id="${machine.id}"]`
        );

      if (!input) {
        return;
      }

      const card =
        input.closest(
          ".machine-card"
        );

      if (!card) {
        return;
      }

      const timer =
        card.querySelector(
          ".timer"
        );

      if (!timer) {
        return;
      }

      timer.textContent =
        formatTime(
          getElapsed(machine)
        );

    });

    updateStats();

  }, 1000);


  /* =======================================================
     CINEMATIC ENTRY
  ======================================================= */

  const entry =
    document.getElementById(
      "gzEntry"
    );

  const progress =
    document.getElementById(
      "gzProgress"
    );

  const percent =
    document.getElementById(
      "gzPercent"
    );

  const loadingText =
    document.getElementById(
      "gzLoadingText"
    );

  const bootState =
    document.getElementById(
      "gzBootState"
    );


  function runEntryAnimation() {

    if (!entry) {
      return;
    }

    const messages = [

      "INITIALIZING GAMING SYSTEM",

      "CONNECTING TO LOCAL NETWORK",

      "CHECKING PC STATIONS",

      "PC 01 — ONLINE",

      "PC 02 — ONLINE",

      "PC 03 — ONLINE",

      "CHECKING PLAYSTATION SYSTEMS",

      "PS5 SLIM — ONLINE",

      "PS5 DISK — ONLINE",

      "CALIBRATING RACING SYSTEM",

      "WHEEL 01 — ONLINE",

      "VERIFYING ALL STATIONS",

      "SYSTEMS READY"

    ];

    const duration =
      4000;

    const startTime =
      performance.now();


    function animate(now) {

      const elapsed =
        now - startTime;

      const raw =
        Math.min(
          elapsed / duration,
          1
        );

      const value =
        Math.floor(
          raw * 100
        );


      if (progress) {

        progress.style.width =
          value + "%";

      }


      if (percent) {

        percent.textContent =
          value + "%";

      }


      const index =
        Math.min(
          Math.floor(
            value /
            (100 / messages.length)
          ),
          messages.length - 1
        );


      if (loadingText) {

        loadingText.textContent =
          messages[index];

      }


      if (bootState) {

        bootState.textContent =
          value >= 100
            ? "READY"
            : "BOOTING";

      }


      if (raw < 1) {

        requestAnimationFrame(
          animate
        );

      }

      else {

        setTimeout(() => {

          if (entry) {

            entry.classList.add(
              "exit"
            );

          }

        }, 400);


        setTimeout(() => {

          if (entry) {

            entry.remove();

          }

        }, 1600);

      }

    }


    requestAnimationFrame(
      animate
    );

  }


  /* =======================================================
     INITIALIZE
  ======================================================= */

  loadData();

  renderMachines();

  runEntryAnimation();


  /* =======================================================
     SHOW OWNER LOGIN
     AFTER APP HAS LOADED
  ======================================================= */

  if (!ownerUnlocked) {

    setTimeout(() => {

      showOwnerLogin();

    }, 500);

  }


  /* =======================================================
     SYSTEM CONSOLE MESSAGE
  ======================================================= */

  console.log(
    "%c HETAUDA GAMING ZONE — SYSTEM ONLINE ",
    "background:#39ff14;color:#000;font-size:15px;font-weight:bold;padding:8px 12px;border-radius:4px;"
  );

});