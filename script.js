document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("main-nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const inquiryForm = document.getElementById("inquiry-form");
  const formStatus = document.getElementById("form-status");

  if (inquiryForm && formStatus) {
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("visitor-name");
      const visitorName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "there";
      formStatus.textContent = `You are on the board, ${visitorName}! Your booking request for The Alcove Restro & Gaming is in. Good food and great games await. See you soon!`;
      inquiryForm.reset();
    });
  }
});
