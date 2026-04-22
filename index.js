// import data from "../typing-speed-test-main/data.json";
const text = document.querySelector(".text");
const selectDifficulty = document.getElementById("difficulty");
const mainSection = document.querySelector("main");
const starter = document.querySelector(".starter");
const textInput = document.querySelector("#textInput");
const timerSeconds = document.querySelector(".seconds");
const timerMinutes = document.querySelector(".minutes");
const WPM = document.querySelector(".wpm");
const timeOption = document.querySelector("#Time");
let numberOfTimeIntervals = 0;

const Accuracy = document.querySelector("#accuracy");

// TO GET THE WHOLE JSON TEXTS
async function loadData(params) {
  const res = await fetch("../typing-speed-test-main/data.json");
  const data = await res.json();
  return data;
}
// TO GET WHICH TEXT LEVEL TO BE DISPLAYED
async function main(level) {
  data = await loadData();
  text.textContent = "";
  const dataText = data[level][Math.floor(Math.random() * 10)].text;
  dataText.split("").forEach((char) => {
    const span = document.createElement("span");
    span.innerText = char;
    text.appendChild(span);
  });
  //text.textContent = data[level][Math.floor(Math.random() * 10)].text;
}

function substraction(num) {
  return num - 1;
}
function addition(num) {
  return num + 1;
}

//HANDLING ACTIVITIES PER SECONDS INCLUDING TIME CHANGE
function timeHandler(addOrMinus) {
  // TO ADD THE CURRENT WPM, ACCURACY AND CHARACTERS TO THE LOCAL STORAGE
  function storage() {
    const results = {
      wpm: WPM.innerText,
      accuracy: Accuracy.innerText,
      characters: textInput.value.length,
    };
    localStorage.setItem("results", JSON.stringify(results));
    clearInterval((window.location.href = "./otherHtml/result.html"));
  }

  // TO INCREASE OR DECREASE THE SECONDS AND MINUTES
  setInterval(() => {
    if (text.innerText.length > textInput.value.length) {
      let seconds = Number(timerSeconds.innerText);
      let timeLeft;
      if ((seconds >= 0) & (seconds <= 60)) {
        timeLeft = addOrMinus(Number(timerSeconds.innerText))
          .toString()
          .padStart(2, "0");
        // TO INCREASE THE MINUTES
        if (timeLeft >= 60) {
          timeLeft = "00";
          timerMinutes.innerText = addition(Number(timerMinutes.innerText));
        }
        if (timeLeft < 0) {
          timeLeft = "00";
          storage();
        }
      }
      timerSeconds.innerText = timeLeft;

      // CALCULATING THE NEW WPM, ACCURACY , CHARACTER
      const typedCharacters = textInput.value.length;
      numberOfTimeIntervals++;

      let typedWords = typedCharacters / 5;
      let wordPerMin = Math.round(typedWords / (numberOfTimeIntervals / 60));
      WPM.innerText = wordPerMin;
    } else if (text.innerText.length <= textInput.value.length) {
      storage();
    }
  }, 1000);
}

function timeCountDown(substraction) {
  //while (text.innerText.length > textInput.value.length) {}
  timeHandler(substraction);
}

document.addEventListener("DOMContentLoaded", () => {
  main("easy");
});

selectDifficulty.addEventListener("change", () => {
  main(selectDifficulty.value);
});

// TO REGULATE THE INITAL STARTING BUTTON AND HANDLE LEVELS AND TIME OPTION
//CALLING ON THE TIMEHANDLER AND MAIN FUNC. ALSO FOCUING TYPER ON TEXT
mainSection.addEventListener("click", () => {
  if (!starter.classList.contains("hidden")) {
    starter.classList.remove("flex");
    starter.classList.add("hidden");
  }
  //console.log(timeCountDown.value);
  if (timeOption.value === "Passage") {
    timeHandler(addition);
  } else {
    timeCountDown(substraction);
  }
  textInput.focus();
  timeOption.disabled = true;
});

// TO HANDLE USER INPUT TEXT MARKING CORRECT AND INCORRECT ONES AS WELL
textInput.addEventListener("input", () => {
  const typed = textInput.value;
  const spans = document.querySelectorAll(".text span");
  let correctWords = 0;
  let incorrectWords = 0;

  spans.forEach((span, index) => {
    const char = typed[index];

    span.classList.remove("text-green-500", "text-red-500");

    if (char == null) {
      span.classList.remove("text-green-500", "text-red-500");
    } else if (char == span.innerText) {
      span.classList.add("text-green-500");
      correctWords += 1;
    } else if (!(char == span.innerText)) {
      span.classList.add("text-red-500");
      incorrectWords += 1;
    }

    let accuracyResult = 100 - (incorrectWords / index) * 100;
    console.log(accuracyResult.toFixed(2));
    Accuracy.innerText = `${accuracyResult.toFixed(1)} %`;
  });
});
