// DARK MODE WITH MEMORY
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

// Load saved theme
window.onload = function () {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }
};

// JOIN BUTTON
function joinNow() {
    alert("Thank you for joining She Can Foundation ❤️");
}
function submitForm(event) {
    event.preventDefault();
    alert("Thank you! Your message has been received. We will contact you soon ❤️");
}