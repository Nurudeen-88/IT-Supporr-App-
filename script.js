const form = document.getElementById("ticketForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
const form = document.getElementById("ticketForm");
const message = document.getElementById("message");

// Load previously saved tickets
let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const problem = document.getElementById("problem").value;
    const priority = document.getElementById("priority").value;

    // Create a new ticket
    const ticket = {
        id: "TKT-" + Date.now(),
        name: name,
        problem: problem,
        priority: priority,
        status: "Open",
        date: new Date().toLocaleString()
    };

    // Add ticket to the ticket collection
    tickets.push(ticket);

    // Save tickets in browser storage
    localStorage.setItem("tickets", JSON.stringify(tickets));

    // Display confirmation
    message.textContent =
        "Ticket submitted successfully! Ticket ID: " + ticket.id;

    form.reset();
});



});
