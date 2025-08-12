document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector('form');
    const commentField = document.querySelector('textarea[name="Comment"]');

    form.addEventListener("submit", function (event) {
        // Trim spaces and check if empty
        if (commentField.value.trim() === "") {
            alert("Please write a comment before sending!");
            event.preventDefault(); // Stop form from sending
        } else {
            alert("Your comment has been sent. Thank you!");
        }
    });
});