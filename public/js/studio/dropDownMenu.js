    const dropdown = document.getElementById("dropdown");
    const myAccountButton = document.getElementById("myAccountButton");
    const arrowDown = document.getElementById("arrowDown");
    myAccountButton.addEventListener("focus", function () {
      dropdown.style.display = "block";
      arrowDown.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                             <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                           </svg>
                          `;
    });
    myAccountButton.addEventListener("focusout", function () {
      dropdown.style.display = "none";
      arrowDown.innerHTML = `     <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m19.5 8.25-7.5 7.5-7.5-7.5"
                  />
                </svg>`;
    });