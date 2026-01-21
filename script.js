// ===== Navigation Toggle =====
document.addEventListener("DOMContentLoaded", function () {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      nav.classList.toggle("active");
      // Animate hamburger to X
      this.classList.toggle("active");
    });
  }

  // Close nav when clicking on a link (mobile)
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      if (nav.classList.contains("active")) {
        nav.classList.remove("active");
        navToggle.classList.remove("active");
      }
    });
  });
});

// ===== Quiz Functionality =====
const quizForm = document.getElementById("quiz-form");
const quizResult = document.getElementById("quiz-result");

// Correct answers for the quiz
const correctAnswers = {
  q1: { answer: "b", text: "User Registered Login" },
  q2: { answer: "c", text: "CSS" },
  q3: { answer: "b", text: "Héberger et fournir des pages web" },
  q4: { answer: "a", text: 'Utiliser "123456" ' },
  q5: { answer: "d", text: "Souris uniquement" },
  q6: { answer: "c", text: "Un service de stockage et de calcul en ligne" },
};
if (quizForm) {
  // Add visual feedback when selecting options
  const quizOptions = document.querySelectorAll(".quiz-option");
  quizOptions.forEach((option) => {
    option.addEventListener("click", function () {
      // Remove selected class from siblings
      const siblings = this.parentElement.querySelectorAll(".quiz-option");
      siblings.forEach((sib) => sib.classList.remove("selected"));
      // Add selected class to clicked option
      this.classList.add("selected");
    });
  });

  quizForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let score = 0;
    const totalQuestions = Object.keys(correctAnswers).length;
    const userAnswers = {};

    // Check each answer
    for (let i = 1; i <= totalQuestions; i++) {
      const questionName = "q" + i;
      const selectedOption = document.querySelector(
        `input[name="${questionName}"]:checked`
      );

      if (selectedOption) {
        userAnswers[questionName] = selectedOption.value;

        // Find the parent option element
        const optionLabel = selectedOption.closest(".quiz-option");

        if (selectedOption.value === correctAnswers[questionName].answer) {
          score++;
          optionLabel.classList.add("correct");
        } else {
          optionLabel.classList.add("incorrect");
          // Highlight the correct answer
          const correctOption = document.querySelector(
            `input[name="${questionName}"][value="${correctAnswers[questionName].answer}"]`
          );
          if (correctOption) {
            correctOption.closest(".quiz-option").classList.add("correct");
          }
        }
      } else {
        // No answer selected - highlight correct answer
        const correctOption = document.querySelector(
          `input[name="${questionName}"][value="${correctAnswers[questionName].answer}"]`
        );
        if (correctOption) {
          correctOption.closest(".quiz-option").classList.add("correct");
        }
      }
    }

    // Display score
    const scoreElement = document.getElementById("score");
    const messageElement = document.getElementById("message");
    const correctAnswersList = document.getElementById("correct-answers");

    scoreElement.textContent = `${score}/${totalQuestions}`;

    // Message based on score
    const percentage = (score / totalQuestions) * 100;
    let message = "";
    if (percentage >= 90) {
      message =
        "Excellent ! Vous maîtrisez parfaitement le développement web !";
    } else if (percentage >= 70) {
      message =
        "Très bien ! Vous avez de bonnes connaissances en développement web.";
    } else if (percentage >= 50) {
      message =
        "Pas mal ! Continuez à pratiquer pour améliorer vos compétences.";
    } else {
      message =
        "Continuez d'apprendre ! Le développement web s'apprend avec la pratique.";
    }
    messageElement.textContent = message;

    // Display correct answers
    correctAnswersList.innerHTML = "";
    for (let i = 1; i <= totalQuestions; i++) {
      const li = document.createElement("li");
      li.innerHTML = `<strong>Q${i}:</strong> <span class="correct-answer">${
        correctAnswers["q" + i].text
      }</span>`;
      correctAnswersList.appendChild(li);
    }

    // Show result
    quizResult.classList.add("show");

    // Disable form inputs
    const inputs = quizForm.querySelectorAll("input");
    inputs.forEach((input) => (input.disabled = true));

    // Scroll to result
    quizResult.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

// Reset quiz function
function resetQuiz() {
  // Reset form
  if (quizForm) {
    quizForm.reset();

    // Enable inputs
    const inputs = quizForm.querySelectorAll("input");
    inputs.forEach((input) => (input.disabled = false));

    // Remove all visual feedback classes
    const options = quizForm.querySelectorAll(".quiz-option");
    options.forEach((option) => {
      option.classList.remove("selected", "correct", "incorrect");
    });

    // Hide result
    quizResult.classList.remove("show");

    // Scroll to top of quiz
    quizForm.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// ===== Contact Form =====
const contactForm = document.getElementById("contact-form");
const contactSuccess = document.getElementById("contact-success");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(contactForm);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    // Validate form
    if (!data.name || !data.email || !data.subject || !data.message) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      alert("Veuillez entrer une adresse email valide.");
      return;
    }

    // Simulate form submission (in a real app, you would send this to a server)
    console.log("Form submitted:", data);

    // Show success message
    contactSuccess.classList.add("show");
    contactForm.style.display = "none";

    // Reset form
    contactForm.reset();
  });
}

// ===== Skill Progress Animation =====
function animateSkillBars() {
  const skillBars = document.querySelectorAll(".skill-progress");

  skillBars.forEach((bar) => {
    const targetWidth = bar.style.width;
    bar.style.width = "0%";

    setTimeout(() => {
      bar.style.width = targetWidth;
    }, 300);
  });
}

// Run animation when page loads
document.addEventListener("DOMContentLoaded", function () {
  // Check if we're on the competences page
  if (document.querySelector(".skill-progress")) {
    // Use Intersection Observer to animate when visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateSkillBars();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );

    const skillSection = document.querySelector(".skills-grid");
    if (skillSection) {
      observer.observe(skillSection);
    }
  }
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ===== Add animation on scroll =====
function revealOnScroll() {
  const elements = document.querySelectorAll(
    ".card, .timeline-item, .project-card, .passion-card"
  );

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100) {
      element.style.opacity = "1";
      element.style.transform = "translateY(0)";
    }
  });
}

// Initial state for scroll animation
document.addEventListener("DOMContentLoaded", function () {
  const elements = document.querySelectorAll(
    ".card, .timeline-item, .project-card, .passion-card"
  );
  elements.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(20px)";
    element.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  });

  // Trigger initial check
  revealOnScroll();
});

window.addEventListener("scroll", revealOnScroll);
