const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


// MOBILE MENU

menuToggle.addEventListener("click", () => {

  navLinks.classList.toggle("active");

  if (navLinks.classList.contains("active")) {
    menuToggle.textContent = "✕";
  } else {
    menuToggle.textContent = "☰";
  }

});


// CLOSE MENU AFTER CLICK

document.querySelectorAll(".nav-links a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";

  });

});


// NAVBAR BACKGROUND ON SCROLL

window.addEventListener("scroll", () => {

  const header = document.querySelector(".header");

  if (window.scrollY > 50) {
    header.style.boxShadow = "0 8px 30px rgba(0,0,0,.15)";
  } else {
    header.style.boxShadow = "none";
  }

});


// APPLICATION FORM

const form = document.getElementById("applicationForm");

form.addEventListener("submit", function(event) {

  event.preventDefault();

  const name = document.getElementById("name").value;
  const program = document.getElementById("program").value;

  if (!name || !program) {

    alert("Please complete all required fields.");

    return;

  }

  alert(
    `Thank you, ${name}! Your request for ${program} has been received. Our admissions team will contact you shortly.`
  );

  form.reset();

});


// SMOOTH SCROLL

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function(event) {

    const target = document.querySelector(
      this.getAttribute("href")
    );

    if (target) {

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth"
      });

    }

  });

});
