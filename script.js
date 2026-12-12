
const form = document.getElementById("ticketForm");
const message = document.getElementById("message");

// Load previously saved tickets
let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

// Handle form submission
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

    // Save ticket
    tickets.push(ticket);

    localStorage.setItem("tickets", JSON.stringify(tickets));
    displayTickets();

    // Display confirmation
    message.textContent =
        "Ticket submitted successfully! Ticket ID: " + ticket.id;

    form.reset();
});

// Find the ticket history table
const ticketHistory = document.getElementById("ticketHistory");

// Display all saved tickets
function displayTickets() {
    ticketHistory.innerHTML = "";

    tickets.forEach(function(ticket) {
        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = ticket.id;

        const nameCell = document.createElement("td");
        nameCell.textContent = ticket.name;

        const priorityCell = document.createElement("td");
        priorityCell.textContent = ticket.priority;

        const statusCell = document.createElement("td");
        statusCell.textContent = ticket.status;

        row.appendChild(idCell);
        row.appendChild(nameCell);
        row.appendChild(priorityCell);
        row.appendChild(statusCell);

        ticketHistory.appendChild(row);
    });
}

// Display saved tickets when the page loads
displayTickets();

