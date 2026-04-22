// TO FETCH WPM, ACCURACY, CHARCTERS FROM THE LOCAL STORAGE AND DISPLAY THEM
let results = JSON.parse(localStorage.getItem("results"));
console.log(results);

const resultWPM = document.querySelector("#resultwpm");
const resultAccuracy = document.querySelector("#resultAccuracy");
const resultCharacters = document.querySelector("#resultCharacters");

const resetButton = document.querySelector("#button");

resetButton.addEventListener("click", () => {
  window.location.href = "../";
});

resultWPM.innerText = results.wpm;
resultAccuracy.innerText = results.accuracy;
resultCharacters.innerText = results.characters;
