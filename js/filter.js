import { renderTickets } from "./ui.js";
import { loadTickets } from "./storage.js";

  function allTickets(list){
        return loadTickets()
}

    function newestTickets(list){
        return [...list].sort((a,b) => new Date(b.date) - new Date(a.date));
}

    function oldestTickets(list){
    return [...list].sort((a, b) => new Date(a.date) - new Date(b.date));
}

    function byStatusTickets(list){
    return list.filter((tiket) => tiket.status === "open");
}

    

    function sortByPriority(list){
        const critical = list.filter((ticket) => ticket.priority === "critical");
        const high = list.filter((ticket) => ticket.priority === "high");
        const medium = list.filter((ticket) => ticket.priority === "medium");
        const low = list.filter((ticket) => ticket.priority === "low");

        return [...critical, ...high, ...medium, ...low];
}

    document.addEventListener('click', (event) => {
        if (event.target.closest('.allBtn')) {
            renderTickets(allTickets(loadTickets()));
    }
        if (event.target.closest('.newestBtn')) {
            renderTickets(newestTickets(loadTickets()))
    }
        if (event.target.closest('.oldestBtn')) {
            renderTickets(oldestTickets(loadTickets()))
    }
        if (event.target.closest('.byPriorityBtn')) {
            renderTickets(sortByPriority(loadTickets()))
    }
        if(event.target.closest('.byStatus')){
            renderTickets(byStatusTickets(loadTickets()));
        }
    });
renderTickets();