const sidebar = document.querySelector(".sidebar");
const miniSidebar = document.querySelector(".miniSidebar");
const book = document.getElementById("book");

let sidebarVisible = false;

book.addEventListener("click", () => {
  sidebarVisible = !sidebarVisible;

  if (sidebarVisible) {
    sidebar.style.display = "grid";
    book.style.background = "#e9e9e9";
    miniSidebar.style.display = "none";
    const mediaQueryString = "(max-width: 45rem)"; // Example: targeting screens up to 768px wide
    const mediaQueryList = window.matchMedia(mediaQueryString);
    mediaQueryList.addEventListener("change", (event) => {
      if (event.matches) {
        sidebar.style.display = "none";
      }else{
        sidebar.style.display = "grid";
      }
    });
  } else {
    sidebar.classList.add("fade-out"); // Optional fade-out class
    setTimeout(() => {
      sidebar.style.display = "";
      book.style.background = "transparent";
      miniSidebar.style.display = "grid";
      sidebar.classList.remove("fade-out");
    }, 0); // Adjust to match any transition
  }
});

// Hide miniSidebar on hover too — only if not already visible
sidebar.addEventListener("mouseenter", () => {
  if (!sidebarVisible) {
    miniSidebar.style.display = "none";
    sidebar.style.display = "grid";
  }

  if (sidebar.sytle.display === "grid") {
    miniSidebar.style.display = "none";
  }
});

miniSidebar.addEventListener("mouseenter", () => {
  if (!sidebarVisible) {
    sidebar.style.display = "grid";
    miniSidebar.style.display = "none";
  }
});

sidebar.addEventListener("mouseleave", () => {
  if (!sidebarVisible) {
    sidebar.style.display = "";
    miniSidebar.style.display = "grid";
    const mediaQueryString = "(max-width: 45rem)"; // Example: targeting screens up to 768px wide
    const mediaQueryList = window.matchMedia(mediaQueryString);
    //if (mediaQueryList.matches) {
    //  miniSidebar.style.display = "none";
    //  // Execute JavaScript code specific to this media size
    //} else {
    //  miniSidebar.style.display = "grid";
    //}

    mediaQueryList.addEventListener("change", (event) => {
      if (event.matches) {
        miniSidebar.style.display = "none";
      } else {
        miniSidebar.style.display = "grid";
      }
    });
  }
});
