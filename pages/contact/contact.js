const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");

const emailInput = document.getElementById("email");

const phoneInput = document.getElementById("phone");

const messageInput = document.getElementById("message");

form.addEventListener("submit", function(event){

    event.preventDefault();

    clearErrors();

    let valid = true;

    // Name validation
    if(nameInput.value.trim() === ""){

        showError(nameInput, "Name is required.");

        valid = false;

    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(emailInput.value.trim() === ""){

        showError(emailInput, "Email is required.");

        valid = false;

    }
    else if(!emailPattern.test(emailInput.value.trim())){

        showError(emailInput, "Enter a valid email address.");

        valid = false;

    }

    // Phone validation
    const phonePattern = /^[0-9]+$/;

    if(phoneInput.value.trim() === ""){

        showError(phoneInput, "Phone number is required.");

        valid = false;

    }
    else if(!phonePattern.test(phoneInput.value.trim())){

        showError(phoneInput, "Phone number must contain digits only.");

        valid = false;

    }

    // Message validation
    if(messageInput.value.trim() === ""){

        showError(messageInput, "Please enter your message.");

        valid = false;

    }

    if(valid){

        alert("Message sent successfully!");

        form.reset();

    }

});

function showError(input, message){

    input.classList.add("invalid");

    input.nextElementSibling.textContent = message;

}

function clearErrors(){

    const inputs = document.querySelectorAll("input, textarea");

    const errors = document.querySelectorAll(".error");

    inputs.forEach(function(input){

        input.classList.remove("invalid");

    });

    errors.forEach(function(error){

        error.textContent = "";

    });

}