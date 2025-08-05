// Show greeting based on time
function showGreeting() {
    const greetingElement = document.getElementById("greeting");
    const hour = new Date().getHours();
    let greeting;

    if (hour < 12) {
        greeting = "Good Morning!";
    } else if (hour < 16) {
        greeting = "Good Afternoon!";
    } else {
        greeting = "Good Evening!";
    }

    greetingElement.textContent = greeting + " Welcome to my portfolio.";
}

window.onload = showGreeting;
document.addEventListener("DOMContentLoaded", function () {
    const downloadLink = document.querySelector(".download-btn");
    downloadLink.addEventListener("click", function () {
        alert("Your resume will be downloaded shortly.");
    });
});
function sayHi() {
    alert("Thank you for visiting my portfolio!");
    window.close();
    }
