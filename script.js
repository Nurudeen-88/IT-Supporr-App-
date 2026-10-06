const form = document.getElementById("ticketForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const problem = document.getElementById("problem").value;
    const priority = document.getElementById("priority").value;

    message.innerHTML =
        `Ticket submitted successfully.<br>
         User: ${name}<br>
         Priority: ${priority}<br>
         Problem: ${problem}`;

});