//const speedArea = document.querySelectorAll(".wrapper__speedArea");
//
//speedArea.forEach((button) => {
//  button.innerHTML = `
//                      <button
//                      class="wrapper__speedArea__speedButton"
//                      >
//                      <div
//                        class="wrapper__speedArea__speedButton__text"
//                      >
//                        1.0x
//                      </div>
//                      </button>
//                      <button
//                      class="wrapper__speedArea__speedButton"
//                      >
//                      <div
//                        class="wrapper__speedArea__speedButton__text"
//                      >
//                        2.0x
//                      </div>
//                      </button>
//                      <button
//                      class="wrapper__speedArea__speedButton"
//                      >
//                      <div
//                        class="wrapper__speedArea__speedButton__text"
//                      >
//                        3.0x
//                      </div>
//                      </button>
//                      <button
//                      style="margin-bottom: 0.5rem"
//                      class="wrapper__speedArea__speedButton"
//                      >
//                      <div
//                        class="wrapper__speedArea__speedButton__text"
//                      >
//                        4.0x
//                      </div>
//                      </button>
//                      `;
//});
//
//var currentValueOfSpeedButton = document.querySelector(
//  ".wrapper__speedsButton"
//);
//
//const speedButton = document.querySelectorAll(
//  ".wrapper__speedArea__speedButton"
//);
//
//speedButton.forEach((button) => {
//  button.addEventListener("click", function () {
//    currentValueOfSpeedButton.innerHTML = button.innerHTML;
//  });
//});

let currentSpeed = 0; // Initial speed
const speedButton = document.querySelector(".wrapper__speedsButton");
const speedArea = document.querySelector(".wrapper__speedArea");

speedArea.innerHTML = `
  <div class="wrapper__speedArea__speedControl">
    
    <div class="wrapper__speedArea__speedControl__text" id="speedDisplay">${currentSpeed.toFixed(1)}%x</div>
    
  </div>
`;

document.getElementById("increase").addEventListener("click", () => {
  currentSpeed = Math.min(currentSpeed + 1, 100); // Limit max speed to 4.0x
  updateSpeedDisplay();
});

document.getElementById("decrease").addEventListener("click", () => {
  currentSpeed = Math.max(currentSpeed - 1, -100); // Limit min speed to 0.5x
  updateSpeedDisplay();
});

function updateSpeedDisplay() {
  document.getElementById("speedDisplay").textContent =
    `${currentSpeed.toFixed()}%x`;
  speedButton.innerHTML = `${currentSpeed.toFixed()}% x`;
}

const speedInputButton = document.getElementById("speedArea");
speedInputButton.addEventListener("click", function (e) {
  e.preventDefault();
  speedButton.innerText = "set";

  if (speedButton.innerText == "set") {
    speedButton.addEventListener("click", function () {
      speedButton.innerText = speedArea.value + " x";
    });
  }
});

speedButton.addEventListener("click", function () {
  if (speedButton.innerText == "set") {
    speedArea.style.display = "none";
  }else{
    speedArea.style.display = "block";
  }
});
