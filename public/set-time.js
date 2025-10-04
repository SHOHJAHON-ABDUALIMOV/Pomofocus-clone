"use-strict";

let mainPage = document.getElementById("main");
let timeSection = document.getElementById("time-section");
let pomodoro = document.getElementById("pomodoro");
let shortBreak = document.getElementById("short-break");
let longBreak = document.getElementById("long-break");
let clockEl = document.getElementById("clock");
let startBtn = document.getElementById("start");
let addTaskBtn = document.getElementById("add-task-btn");
let pageTitle = document.getElementById("title");
let progressBar = document.getElementById("progress-bar");

let Breakminute, time, strt, updateTitle, moveNext, wit;
wit = 0;

Breakminute = 25;
time = Breakminute * 60;
moveNext = 100 / time;

let setStyle = {
  pomofocus: function () {
    startBtn.textContent = "START";
    mainPage.style.background = "rgb(240, 91, 86)";
    timeSection.style.background = "rgba(255, 255, 255, 0.1)";
    startBtn.style.color = "rgb(240, 91, 86)";
    addTaskBtn.style.background = "rgb(177, 59, 56)";
    Breakminute = 25;
    time = Breakminute * 60;
    clockEl.textContent = "25:00";
    moveNext = 100 / time;
    wit = 0;
    updateTitle = "Time To Work";
    pageTitle.textContent = `25:00 | ${updateTitle}`;
  },
  shrtBrk: function () {
    startBtn.textContent = "START";
    mainPage.style.background = "rgb(76, 166, 169)";
    startBtn.style.color = "rgb(76, 166, 169)";
    timeSection.style.background = "rgba(255, 255, 255, 0.1)";
    addTaskBtn.style.background = "rgb(75, 140, 146)";
    Breakminute = 5;
    time = Breakminute * 60;
    clockEl.textContent = "05:00";
    moveNext = 100 / time;
    wit = 0;
    updateTitle = "Short Break";
    pageTitle.textContent = `05:00 | ${updateTitle}`;
  },
  lngBrk: function () {
    debugger;
    startBtn.textContent = "START";
    mainPage.style.background = "rgb(73, 143, 193)";
    startBtn.style.color = "rgb(73, 143, 193)";
    timeSection.style.background = "rgba(255, 255, 255, 0.1)";
    addTaskBtn.style.background = "rgb(60, 120, 166)";
    Breakminute = 15;
    time = Breakminute * 60;
    clockEl.textContent = "15:00";
    moveNext = 100 / time;
    wit = 0;
    updateTitle = "Long Break";
    pageTitle.textContent = `15:00 | ${updateTitle}`;
  },
};

let clickHandlers = {
  start: function () {},
  stop: function () {},
};
let startStop = false;
let clearInt;

let runFunc = function () {
  startStop = !startStop;
  if (startStop) {
    clearInt = setInterval(countDown, 1000);
  } else {
    startBtn.textContent = "START";
    clearInterval(clearInt);
  }
};

function countDown() {
  debugger;
  startBtn.textContent = "STOP";

  minute = Math.floor(time / 60);
  let second = time % 60;

  if (minute < 1) {
    clearInterval((minute = 0));
  }
  var formatNum = ("0" + second).slice(-2);
  var formatNum1 = ("0" + minute).slice(-2);
  clockEl.innerHTML = `${formatNum1}:${formatNum}`;
  wit = wit + moveNext;
  progressBar.style.width = `${wit}%`;

  pageTitle.innerHTML = `${formatNum1}:${formatNum} | ${updateTitle}`;
  time--;
}

pomodoro.onclick = setStyle.pomofocus;
shortBreak.onclick = setStyle.shrtBrk;
longBreak.onclick = setStyle.lngBrk;
startBtn.onclick = runFunc;

document.addEventListener("DOMContentLoaded", function () {
  const settingsBtn = document.querySelector("#hdr-btn h3:nth-child(2)");
  const settingsModal = document.getElementById("settings-modal");
  const settingsClose = settingsModal.querySelector(".close");

  settingsBtn.addEventListener("click", function () {
    settingsModal.style.display = "block";
  });

  settingsClose.addEventListener("click", function () {
    settingsModal.style.display = "none";
  });

  const signupBtn = document.querySelector("#hdr-btn h3:nth-child(3)");
  const signupModal = document.getElementById("signup-modal");
  const signupClose = signupModal.querySelector(".close");

  signupBtn.addEventListener("click", function () {
    signupModal.style.display = "block";
  });

  signupClose.addEventListener("click", function () {
    signupModal.style.display = "none";
  });

  window.addEventListener("click", function (event) {
    if (event.target === settingsModal) {
      settingsModal.style.display = "none";
    }
    if (event.target === signupModal) {
      signupModal.style.display = "none";
    }
  });

  const startBtn = document.getElementById("start");
  const pomodoroBtn = document.getElementById("pomodoro");
  const shortBreakBtn = document.getElementById("short-break");
  const longBreakBtn = document.getElementById("long-break");
  const clock = document.getElementById("clock");

  let timer;
  let isRunning = false;
  let currentMode = "pomodoro";
  let timeLeft = 25 * 60;

  pomodoroBtn.addEventListener("click", function () {
    currentMode = "pomodoro";
    timeLeft = document.getElementById("pomodoro-time").value * 60;
    updateClock();
    resetActiveButtons();
    this.classList.add("active");
  });

  shortBreakBtn.addEventListener("click", function () {
    currentMode = "short-break";
    timeLeft = document.getElementById("short-break-time").value * 60;
    updateClock();
    resetActiveButtons();
    this.classList.add("active");
  });

  longBreakBtn.addEventListener("click", function () {
    currentMode = "long-break";
    timeLeft = document.getElementById("long-break-time").value * 60;
    updateClock();
    resetActiveButtons();
    this.classList.add("active");
  });

  startBtn.addEventListener("click", function () {
    if (isRunning) {
      stopTimer();
    } else {
      startTimer();
    }
  });

  function startTimer() {
    isRunning = true;
    startBtn.textContent = "STOP";

    timer = setInterval(function () {
      timeLeft--;
      updateClock();

      if (timeLeft <= 0) {
        stopTimer();
        alert("Time is up!");
      }
    }, 1000);
  }

  function stopTimer() {
    isRunning = false;
    startBtn.textContent = "START";
    clearInterval(timer);
  }

  function updateClock() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    clock.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  }

  function resetActiveButtons() {
    pomodoroBtn.classList.remove("active");
    shortBreakBtn.classList.remove("active");
    longBreakBtn.classList.remove("active");
  }

  pomodoroBtn.classList.add("active");
  updateClock();
});
