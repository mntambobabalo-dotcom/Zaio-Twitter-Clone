const themeBtn = document.getElementById("theme-toggle-btn");

// Load saved theme
if(localStorage.getItem("theme") === "light"){
    document.body.classList.add("light-mode");
    themeBtn.innerHTML =
        '<i class="bi bi-sun-fill"></i><span>Light Mode</span>';
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        localStorage.setItem("theme","light");
        themeBtn.innerHTML =
        '<i class="bi bi-sun-fill"></i><span>Light Mode</span>';
    }else{
        localStorage.setItem("theme","dark");
        themeBtn.innerHTML =
        '<i class="bi bi-moon-fill"></i><span>Dark Mode</span>';
    }
});