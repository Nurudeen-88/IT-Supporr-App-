
const form = document.getElementById("ticketForm");
const message = document.getElementById("message");
const ticketHistory = document.getElementById("ticketHistory");
const ticketSearch = document.getElementById("ticketSearch");

// Load previously saved tickets
let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

// Save tickets to browser storage
function saveTickets() {
    localStorage.setItem("tickets", JSON.stringify(tickets));
}

// Handle new ticket submissions
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const problem = document.getElementById("problem").value;
    const priority = document.getElementById("priority").value;

    const ticket = {
        id: "TKT-" + Date.now(),
        name: name,
        problem: problem,
        priority: priority,
        status: "Open",
        date: new Date().toLocaleString()
    };

    tickets.push(ticket);

    saveTickets();
    displayTickets(ticketSearch.value);

    message.textContent =
        "Ticket submitted successfully! Ticket ID: " + ticket.id;

    form.reset();
});

// Display and search saved tickets
function displayTickets(searchTerm = "") {
    ticketHistory.innerHTML = "";

    const search = searchTerm.toLowerCase();

    const matchingTickets = tickets.filter(function(ticket) {
        return (
            ticket.id.toLowerCase().includes(search) ||
            ticket.name.toLowerCase().includes(search) ||
            ticket.status.toLowerCase().includes(search)
        );
    });

    if (matchingTickets.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 4;
        cell.textContent = "No matching tickets found.";

        row.appendChild(cell);
        ticketHistory.appendChild(row);

        return;
    }

    matchingTickets.forEach(function(ticket) {
        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = ticket.id;

        const nameCell = document.createElement("td");
        nameCell.textContent = ticket.name;

        const priorityCell = document.createElement("td");
        priorityCell.textContent = ticket.priority;

        // Create status selection
        const statusCell = document.createElement("td");
        const statusSelect = document.createElement("select");

        const statuses = ["Open", "In Progress", "Resolved"];

        statuses.forEach(function(status) {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;

            statusSelect.appendChild(option);
        });

        statusSelect.value = ticket.status || "Open";

        // Update ticket status when changed
        statusSelect.addEventListener("change", function() {
            ticket.status = statusSelect.value;

            saveTickets();

            message.textContent =
                "Ticket " + ticket.id +
                " status updated to " + ticket.status;

            displayTickets(ticketSearch.value);
        });

        statusCell.appendChild(statusSelect);

        row.appendChild(idCell);
        row.appendChild(nameCell);
        row.appendChild(priorityCell);
        row.appendChild(statusCell);

        ticketHistory.appendChild(row);
    });
}

// Search as the user types
ticketSearch.addEventListener("input", function() {
    displayTickets(ticketSearch.value);
});

// Display saved tickets when the page loads
displayTickets();
