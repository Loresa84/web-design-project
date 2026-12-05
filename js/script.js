let slideIndex = 0;

function showSlide(index) {
  const slides = document.querySelectorAll(".slide");
  if (slides.length === 0) return;

  if (index >= slides.length) {
    slideIndex = 0;
  } else if (index < 0) {
    slideIndex = slides.length - 1;
  } else {
    slideIndex = index;
  }

  slides.forEach((slide) => slide.classList.remove("active"));

  // Aktivizojmë slajdin aktual
  slides[slideIndex].classList.add("active");
}

function changeSlide(step) {
  showSlide(slideIndex + step);
}

document.addEventListener("DOMContentLoaded", () => {
  showSlide(slideIndex);

  const toggleButtons = document.querySelectorAll(".toggle-pass");

  toggleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const passwordInput = button.previousElementSibling;
      if (!passwordInput) return;

      if (passwordInput.type === "password") {
        passwordInput.type = "text";
        button.textContent = "Fshih";
      } else {
        passwordInput.type = "password";
        button.textContent = "Shfaq";
      }
    });
  });

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
    });
  }

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
    });
  }
});
