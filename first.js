// Handle form submission
document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault(); // stop default submit
            window.location.href = "donors.html"; // open donor page
        });
    }
});

