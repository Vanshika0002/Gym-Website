    window.addEventListener("scroll", function() {
      const navbar = document.querySelector("nav.first_section");
      if (window.scrollY > 50) {
        navbar.classList.add("shrink");
      } else {
        navbar.classList.remove("shrink");
      }
    });
