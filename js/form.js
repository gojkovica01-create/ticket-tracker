import { loadTickets, saveTickets } from "./storage.js";
import { validateForm } from "./validation.js";

const ticketStorage = loadTickets();
const params = new URLSearchParams(window.location.search);
const ticketId = params.get("ticketId");

// Pronađi tiket ako postoji ticketId u URL-u
const existingTicket = ticketStorage.find(function(item) {
    return item.id === ticketId;
});

// 1. Popuni formu samo ako uređujemo postojeći tiket
if (existingTicket) {
    document.getElementById("title_Id").value = existingTicket.title;
    document.getElementById("description_Id").value = existingTicket.description;
    document.getElementById("priority").value = existingTicket.priority;
    document.getElementById("assigned").value = existingTicket.assigned;

    const statusRadio = document.querySelector(`input[name="status"][value="${existingTicket.status}"]`);
    if (statusRadio) {
        statusRadio.checked = true;
    }
}

document.getElementById("button").addEventListener('click', function(e) {
    e.preventDefault(); 

    if(!validateForm()){
        return;
    };

    let ticketData = {
        id: ticketId ?? Date.now() + "-" + crypto.randomUUID(),
        title: document.getElementById('title_Id').value,
        description: document.getElementById('description_Id').value,
        status: document.querySelector('input[name="status"]:checked').value,
        priority: document.getElementById('priority').value,
        assigned: document.getElementById('assigned').value,
        date: new Date().toLocaleDateString('sr-RS'),
    };


    const currentTickets = loadTickets();

    if (ticketId) {
        const index = currentTickets.findIndex(function(item) {
            return item.id === ticketId;
        });
        if (index !== -1) {
            currentTickets[index] = ticketData;
        }
    } else {
        currentTickets.push(ticketData);
    }

    // Sačuvaj u localStorage i vrati se na početnu stranicu
    saveTickets(currentTickets);
    window.location.href = "/";
});
