document.addEventListener("DOMContentLoaded", function () {
  // Função genérica para máscara de telefone/celular
  const applyPhoneMask = (e) => {
    let x = e.target.value
      .replace(/\D/g, "")
      .match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
    e.target.value = !x[2]
      ? x[1]
      : "(" + x[1] + ") " + x[2] + (x[3] ? "-" + x[3] : "");
  };

  // --- Página: eventos.html ---
  const formEvento = document.getElementById("formEvento");
  if (formEvento) {
    formEvento.addEventListener("submit", function (event) {
      event.preventDefault();

      const senha = document.getElementById("senha");
      const confirmaSenha = document.getElementById("confirmaSenha");

      if (senha.value !== confirmaSenha.value) {
        confirmaSenha.setCustomValidity("As senhas não coincidem!");
        confirmaSenha.reportValidity();
        return;
      } else {
        confirmaSenha.setCustomValidity("");
      }

      alert("Inscrição bem sucedida!");
      this.reset();
    });

    const confirmaSenhaInput = document.getElementById("confirmaSenha");
    if (confirmaSenhaInput) {
      confirmaSenhaInput.addEventListener("input", function () {
        this.setCustomValidity("");
      });
    }

    const celularInput = document.getElementById("celular");
    if (celularInput) {
      celularInput.addEventListener("input", applyPhoneMask);
    }
  }

  // --- Página: contato.html ---
  const telefoneInput = document.getElementById("telefone");
  if (telefoneInput) {
    telefoneInput.addEventListener("input", applyPhoneMask);
  }

  const formContato = document.getElementById("formContato");
  if (formContato) {
    formContato.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("Mensagem enviada com sucesso!");
      this.reset();
    });
  }

  // --- Página: entrar.html ---
  const formLogin = document.getElementById("formLogin");
  if (formLogin) {
    formLogin.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("Login efetuado com sucesso!");
      this.reset();
    });
  }

  // --- Funcionalidade do SlideShow ---
  const slideshowContainer = document.getElementById("mainSlideshow");

  if (slideshowContainer) {
    let slideIndex = 1;

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const prevBtn = document.getElementById("prevSlide");
    const nextBtn = document.getElementById("nextSlide");
    const slideCounter = document.getElementById("slideCounter");

    const showSlides = (n) => {
      if (n > slides.length) {
        slideIndex = 1;
      }
      if (n < 1) {
        slideIndex = slides.length;
      }

      slides.forEach((slide) => (slide.style.display = "none"));
      dots.forEach((dot) => dot.classList.remove("active-dot"));

      slides[slideIndex - 1].style.display = "block";
      dots[slideIndex - 1].classList.add("active-dot");

      // Atualiza o contador de slides
      if (slideCounter) {
        slideCounter.textContent = slideIndex + " / " + slides.length;
      }
    };

    const plusSlides = (n) => {
      showSlides((slideIndex += n));
    };

    // Event Listeners das setas
    if (prevBtn && nextBtn) {
      prevBtn.addEventListener("click", () => plusSlides(-1));
      nextBtn.addEventListener("click", () => plusSlides(1));
    }

    // Event Listeners das bolinhas
    dots.forEach((dot) => {
      dot.addEventListener("click", function () {
        showSlides((slideIndex = parseInt(this.getAttribute("data-slide"))));
      });
    });

    showSlides(slideIndex);
  }
});
