import {loadTickets } from "./storage.js";

export function renderTickets() {

    const tickets = loadTickets();
    const container = document.querySelector(".ticket_area");

    container.innerHTML = "";

    tickets.forEach(element => {

        const html = `
        <div class = "ticket-section">
            <div class="sampleTicked_Id" data-id="${element.id}">
                <div class="ticket_header">
                    <h4>${element.title}</h4>
                </div>
                <div>
                    <p class="description_sample">${element.description}</p>
                </div>
                <div class="container_ticket">
                    <div class="ticket_left">
                        <label>Status: </label>
                        <span class="sample-status ${element.status}">${element.status}</span><br><br>
                        <label>Priority: </label>
                        <span class="sample-priority ${element.priority}">${element.priority}</span><br><br>
                        <label>Assigned to: </label>
                        <span class="sample-assigned-to">${element.assigned}</span>
                    </div>
                    <div class="ticket_right">
                        <button class="right_btn" id = "delete_btn"">Delete</button><br>
                        <button class="right_btn" id = "edit_btn">Edit</button>
                    </div>
                </div>
            </div>
</div>`;

       


        container.innerHTML += html;
    });

    document.addEventListener('click', (event) => {
        if (event.target.closest('.edit_btn')) {
            console.log('Dynamically added element clicked: ', event.target.dataset.id);
            // 1. Define the target URL (works with relative paths or full URLs)
const url = new URL('/form.html', window.location.origin);

// 2. Append query parameters
url.searchParams.set('ticketId', event.target.dataset.id);
// 3. Navigate to the new URL
window.location.href = url.toString(); 
// Redirects to: https://yourdomain.com

        }
    });

}

 