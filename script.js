const modal = document.querySelector(".rules-container");
const openbtn = document.getElementById("open");
const closedbtn = document.querySelector(".closed");

openbtn.addEventListener("click", function () {
  modal.style.display = "flex";
});

closedbtn.addEventListener("click", function () {
  modal.style.display = "none";
});

window.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});

// ============ Choose play =============
const step1 = document.querySelector(".step-1");
const step2 = document.querySelector(".step-2");

const paper = document.querySelector(".paper");
const rock = document.querySelector(".rock");
const scissor = document.querySelector(".scissor");

const choiceBig = document.querySelector(".choice--big");

const choicesList = ["paper", "rock", "scissor"];

let userPick = "";
let housePick = "";

function createImgElement(src, alt) {
  const img = document.createElement("img");
  img.src = src;
  img.alt = alt;
  return img;
}

choicesList.forEach((choiceName) => {
  const choiceElement = document.querySelector(`.${choiceName}`);
  choiceElement.addEventListener("click", function () {
    userPick = choiceName;

    if (choiceName === "paper") {
      display();
      choiceBig.className = "choice choice--big paper";
      choiceBig.innerHTML = "";
      choiceBig.appendChild(
        createImgElement("./images/icon-paper.svg", "Paper"),
      );
    } else if (choiceName === "rock") {
      display();
      choiceBig.className = "choice choice--big rock";
      choiceBig.innerHTML = "";
      choiceBig.appendChild(createImgElement("./images/icon-rock.svg", "Rock"));
    } else if (choiceName === "scissor") {
      display();
      choiceBig.className = "choice choice--big scissor";
      choiceBig.innerHTML = "";
      choiceBig.appendChild(
        createImgElement("./images/icon-scissors.svg", "Scissors"),
      );
    }
  });
});

function getRandomChoice() {
  const randomIndex = Math.floor(Math.random() * choicesList.length);
  return choicesList[randomIndex];
}

function setHousePickDisplay(housechoice, housePick) {
  housechoice.classList.remove("paper", "rock", "scissor", "choice--empty");
  housechoice.classList.add("choice", "choice--big", housePick);
  housechoice.innerHTML = "";

  if (housePick === "paper") {
    housechoice.appendChild(
      createImgElement("./images/icon-paper.svg", "Paper"),
    );
  } else if (housePick === "rock") {
    housechoice.appendChild(createImgElement("./images/icon-rock.svg", "Rock"));
  } else if (housePick === "scissor") {
    housechoice.appendChild(
      createImgElement("./images/icon-scissors.svg", "Scissors"),
    );
  }
}

function determineWinner(userPick, housePick) {
  if (userPick === housePick) return "Draw";

  if (
    (userPick === "paper" && housePick === "rock") ||
    (userPick === "rock" && housePick === "scissor") ||
    (userPick === "scissor" && housePick === "paper")
  ) {
    return "You Win";
  }

  return "You Lose";
}

function animateWinner(result) {
  const ring = document.createElement("span");
  ring.classList.add("winner-ring");
  const housechoice = document.getElementById("house-choice");
  if (result === "You Win") {
    choiceBig.appendChild(ring);
  } else if (result === "You Lose") {
    const ringHouse = document.createElement("span");
    ringHouse.classList.add("winner-ring");
    housechoice.appendChild(ringHouse);
  }
}

function showResult(housePick) {
  const result = determineWinner(userPick, housePick);

  handleScore(result);

  const resultMessage = document.querySelector(".result-message h2");
  resultMessage.textContent = result;

  document.querySelector(".result-message").style.display = "flex";
  document.querySelector(".battle").classList.add("show-result");

  return result;
}

function revealHousePick() {
  const housechoice = document.getElementById("house-choice");
  const housePick = getRandomChoice();

  setTimeout(() => {
    setHousePickDisplay(housechoice, housePick);
  }, 1000);

  setTimeout(() => {
    const result = showResult(housePick);

    setTimeout(() => {
      animateWinner(result);
    }, 500);
  }, 1500);
}

function display() {
  step1.style.display = "none";
  step2.style.display = "flex";

  revealHousePick();
}

// ============ Play Again =============
const playAgainBtn = document.querySelector(".result-message button");
playAgainBtn.addEventListener("click", function () {
  step2.style.display = "none";
  step1.style.display = "flex";

  choiceBig.className = "choice choice--big";
  choiceBig.innerHTML = "";

  const housechoice = document.getElementById("house-choice");
  housechoice.className = "choice choice--big choice--empty";
  housechoice.innerHTML = "";

  document.querySelectorAll(".winner-ring").forEach((el) => el.remove());

  const resultContainer = document.querySelector(".result-message");
  resultContainer.style.display = "none";
  const battleContainer = document.querySelector(".battle");
  battleContainer.classList.remove("show-result");
});

//=========== Count Score =============
let score = Number(localStorage.getItem("score")) || 0;

function updateScore() {
  const scoreValue = document.getElementById("score-value");
  if (scoreValue) scoreValue.textContent = score;
  localStorage.setItem("score", score);
}

function handleScore(result) {
  if (result === "You Win") {
    score += 1;
  } else if (result === "You Lose") {
    score = Math.max(0, score - 1);
  }
  updateScore();
}

document.addEventListener("DOMContentLoaded", function () {
  updateScore();
});
