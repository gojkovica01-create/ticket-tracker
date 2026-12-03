import { loadTickets, saveTickets } from "./storage.js";

    let tickets = loadTickets();
    let limit = Math.min(3, tickets.length);

    let emptyMessage = "";

   

    const showMore = document.getElementById("showMoreBtn");
    const showLess = document.getElementById("showLessBtn");

    
export function renderTickets(customTickets = null) {

    if(customTickets !== null){
        tickets = customTickets
    }
    else{
    tickets = loadTickets();
}
    if (limit > tickets.length) {
        limit = tickets.length;
    }
    showElements();


}

export function showElements() {
    const container = document.querySelector(".ticket_area");
    container.innerHTML = "";

    document.getElementById("showNmb").textContent = `Showing ${limit} of ${tickets.length} tickets`;

    const visibility = tickets.slice(0, limit);

    if(tickets.length === 0){
        document.querySelector(".ticket_area").innerHTML = `<div class="emptyMessage">
                                                                <h2>There is no tickets to show</h2>
                                                              </div>`;
                                                              return;
    }

    visibility.forEach(element => {
        
        const html = `
        <div class="ticket-section">
            <div class="sampleTicked_Id" data-id="${element.id}">
                <div class="ticket_header">
                    <h4 id="title">${element.title}</h4>
                </div>
                <div>
                    <p class="description_sample">${element.description}</p>
                    <span class="error-message"></span>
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
                        <button class="right_btn delete_btn">Delete</button><br>
                        <button class="right_btn edit_btn">Edit</button>
                        <p class="createdAt">${element.date}</p>
                    </div>
                </div>
            </div>
        </div>`;

        container.innerHTML += html;
    });
}


document.addEventListener('click', (event) => {
    if (event.target.closest('.edit_btn')) {
        const card = event.target.closest('.sampleTicked_Id');
        const ticketId = card.dataset.id;

        const url = new URL('form.html', window.location.href);
        url.searchParams.set('ticketId', ticketId);
        window.location.href = url.toString();
    }

    if (event.target.closest('.delete_btn')) {
        const confirmation = confirm(`Are you sure that you want to delete this ticket?`);
        if (confirmation) {
            const card = event.target.closest('.sampleTicked_Id');
            const tickedId = card.dataset.id;

            const currentTickets = loadTickets();
            const updatedTickets = currentTickets.filter(ticket => String(ticket.id) !== String(tickedId));

            saveTickets(updatedTickets);
            renderTickets();
        }
    }
});

showMore.addEventListener('click', function () {
    limit += 3;
    if (limit > tickets.length) {
        limit = tickets.length;
    }
    showElements();
});

showLess.addEventListener('click', function () {
    limit -= 3;
    const minLimit = Math.min(3, tickets.length);
    if (limit < minLimit) {
        limit = minLimit;
    }
    showElements();
});


