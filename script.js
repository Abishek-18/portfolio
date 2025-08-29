// ===== Smooth scroll for nav links =====
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ===== Contact form handler (Formspree) =====
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Show sending status
    if (formStatus) {
      formStatus.textContent = "⏳ Sending...";
      formStatus.style.color = "blue";
    }

    const formData = new FormData(this);

    try {
      const response = await fetch(this.action, {
        method: this.method,
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        if (formStatus) {
          formStatus.textContent = "✅ Thank you! Your message has been sent.";
          formStatus.style.color = "green";
        } else {
          alert("✅ Thank you! Your message has been sent.");
        }
        this.reset();
      } else {
        if (formStatus) {
          formStatus.textContent = "❌ Oops! Something went wrong.";
          formStatus.style.color = "red";
        } else {
          alert("❌ Oops! Something went wrong.");
        }
      }
    } catch (err) {
      if (formStatus) {
        formStatus.textContent = "⚠️ Network error. Please try again.";
        formStatus.style.color = "red";
      } else {
        alert("⚠️ Network error. Please try again.");
      }
    }
  });
}
