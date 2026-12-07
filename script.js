const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const age = document.getElementById("age").value;
    const course = document.getElementById("course").value;
    const password = document.getElementById("password").value;

    const message = document.getElementById("message");

    if (name === "" || email === "" || age === "" ||
        course === "" || password === "") {

        message.style.color = "red";
        message.innerHTML = "Please fill in all the fields.";

    } 
    else if (!email.includes("@") || !email.includes(".")) {

        message.style.color = "red";
        message.innerHTML = "Please enter a valid email address.";

    }
    else if (Number(age) <= 0) {

        message.style.color = "red";
        message.innerHTML = "Please enter a valid age.";

    }
    else if (password.length < 6) {

        message.style.color = "red";
        message.innerHTML = "Password must contain at least 6 characters.";

    }
    else {

        message.style.color = "green";
        message.innerHTML = "Registration Successful!";

        form.reset();

    }

});