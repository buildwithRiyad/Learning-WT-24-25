document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("donationForm");
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const password = document.getElementById("password");
    const amount = document.getElementById("amount");
    const terms = document.getElementById("terms");

    const inputs = [name, email, phone, password, amount];

    
    inputs.forEach(input => {
        input.addEventListener("focus", () => {
            input.classList.add("focused");
        });
        input.addEventListener("blur", () => {
            input.classList.remove("focused");
        });
    });

    
    name.addEventListener("input", () => {
        if (name.value.length >= 3) {
            setValid(name);
        } else {
            setInvalid(name);
        }
    });

  
    email.addEventListener("input", () => {
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
            setValid(email);
        } else {
            setInvalid(email);
        }
    });

  
    phone.addEventListener("input", () => {
        if (/^\d{11}$/.test(phone.value)) {
            setValid(phone);
        } else {
            setInvalid(phone);
        }
    });

  
    password.addEventListener("input", () => {
        if (/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/.test(password.value)) {
            setValid(password);
        } else {
            setInvalid(password);
        }
    });

 
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        if (name.value.length < 3) {
            alert("Name must be at least 3 characters long.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (!/^\d{11}$/.test(phone.value)) {
            alert("Phone number must be exactly 11 digits.");
            return;
        }

        if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/.test(password.value)) {
            alert("Password must contain at least one uppercase, one lowercase letter, and one digit.");
            return;
        }

        if (!amount.value) {
            alert("Donation amount must be filled.");
            return;
        }

        if (!terms.checked) {
            alert("You must agree to the terms and conditions.");
            return;
        }

        alert("Donation submitted successfully!");
        form.reset();
        inputs.forEach(i => {
            i.classList.remove("valid", "invalid");
        });
    });

    function setValid(input) {
        input.classList.add("valid");
        input.classList.remove("invalid");
    }

    function setInvalid(input) {
        input.classList.add("invalid");
        input.classList.remove("valid");
    }
});
