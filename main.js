/* ============================
   UPGRADED MAIN JAVASCRIPT
   ============================ */

document.addEventListener("DOMContentLoaded", () => {

  /* ------------------------------
     Fade-in Animation on Scroll
  ------------------------------ */
  const revealElements = document.querySelectorAll(".fade-up");

  const revealOnScroll = () => {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        el.classList.add("visible");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();


  /* ------------------------------
     Mobile Navigation Toggle
  ------------------------------ */
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("open");
      if (nav.classList.contains("open")) {
        nav.style.display = "flex";
      } else {
        nav.style.display = "";
      }
    });
  }


  /* ------------------------------
     Modal System
  ------------------------------ */
  window.openPopup = (id) => {
    const popup = document.getElementById(id);
    if (!popup) return;
    popup.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  window.closePopup = (id) => {
    const popup = document.getElementById(id);
    if (!popup) return;
    popup.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  // Close when clicking outside dialog
  document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
      }
    });
  });


  /* ------------------------------
     Quote Form Handler
  ------------------------------ */
  window.submitQuote = (e) => {
    e.preventDefault();

    const name = document.querySelector("#q-name").value;
    const email = document.querySelector("#q-email").value;
    const details = document.querySelector("#q-details").value;

    alert(`Quote request sent!\n\nName: ${name}\nEmail: ${email}`);

    closePopup("quotePopup");
  };


  /* ------------------------------
     Contact Form Handler
  ------------------------------ */
  window.submitContact = (e) => {
    e.preventDefault();

    const name = document.querySelector("#c-name").value;
    const email = document.querySelector("#c-email").value;
    const message = document.querySelector("#c-message").value;

    alert(`Thank you, ${name}! Your message has been received.`);

    document.querySelector("#contactForm").reset();
  };


});
