
    const form = document.getElementById("newTicked_Id");
    let titleInput  = document.getElementById("title_Id");
    let descriptionInput = document.getElementById("description_Id");

    let titleError = document.getElementById("title-error");
    let descriptionError = document.getElementById("description-error");

    export function validateForm(){

        const titleValue = titleInput.value.trim();
        const descriptionValue = descriptionInput.value.trim();

        let isValid = true;
            titleError.textContent =  "";
            descriptionError.textContent = "";

        if(titleValue.length < 3 || titleValue === ""){
            isValid = false;
            titleError.textContent = "Tittle filed cant be empty string or shorther than 3 characters!"
        };

        if(descriptionValue.length < 3 || descriptionValue === ""){
            isValid = false;
            descriptionError.textContent = "Description cant be shorter than 3 characters!"
        };
        return isValid;
    }