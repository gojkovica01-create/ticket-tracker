
    export function validateTicketForm(obj){
        let title = obj.title.trim();
        let description = obj.description;
        let status = obj.status;
        let priority = obj.priority;

        if(title.length < 3){
            document.querySelector(".error-message").innerHTML = `<p>Title must be at least 3 characters long</p>`;
            
        }
        
        
        }
        
    