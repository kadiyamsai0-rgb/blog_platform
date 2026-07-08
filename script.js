window.onload = function () {
    console.log("Welcome to Blog Platform");
};

// EmailJS Initialize
emailjs.init({
    publicKey: "PgSin-bq9XFo5U2zh"
});

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        emailjs.sendForm(
            "service_qa5fv68",
            "template_t4pyofl",
            this
        )
        .then(function () {

            alert("Message Sent Successfully!");
            contactForm.reset();

        })
        .catch(function(error){

    console.log(error);

    alert(error.text);

});

    });

}

const blogForm = document.querySelector(".blog-form");

if (blogForm) {
    blogForm.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Blog Published Successfully!");
    });
}

// Search Blog

const searchInput = document.getElementById("searchInput");

const blogCards = document.querySelectorAll(".blog-card");

searchInput.addEventListener("keyup", function () {

    let value = searchInput.value.toLowerCase();

    blogCards.forEach(function(card){

        let title = card.dataset.title.toLowerCase();

        if(title.includes(value)){

            card.style.display = "block";

        }else{

            card.style.display = "none";

        }

    });

});

// Dark Mode

const darkBtn = document.getElementById("darkModeBtn");

if (darkBtn) {

    darkBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

    });

}// Like Button

const likeButtons = document.querySelectorAll(".like-btn");

likeButtons.forEach(function(button){

    button.addEventListener("click", function(){

        const count = button.nextElementSibling;

        count.textContent = Number(count.textContent) + 1;

    });

});

// Comment Section

const commentButtons = document.querySelectorAll(".comment-btn");

commentButtons.forEach(function(button){

    button.addEventListener("click", function(){

        const commentSection = button.parentElement;

        const input = commentSection.querySelector(".comment-input");

        const list = commentSection.querySelector(".comment-list");

        if(input.value.trim() !== ""){

            const li = document.createElement("li");

            li.textContent = input.value;

            list.appendChild(li);

            input.value = "";

        }

    });

});

// Scroll To Top Button

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Login Form

const loginForm = document.querySelector(".login form");

if(loginForm){

    loginForm.addEventListener("submit",function(e){

        e.preventDefault();

        alert("Login Successful!");

    });

}

// Register Form

const registerForm = document.querySelector(".register-form");

if (registerForm) {

    registerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Registration Successful!");

    });

}

