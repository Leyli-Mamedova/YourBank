document.querySelectorAll(".carousel").forEach((carousel) => {

  if (window.matchMedia("(min-width:576px)").matches) {

    new bootstrap.Carousel(carousel, {
      interval: false
    });

    let $carousel = $(carousel);
    let $inner = $carousel.find(".carousel-inner");
    let $items = $carousel.find(".carousel-item");

    let carouselWidth = $inner[0].scrollWidth;
    let cardWidth = $items.outerWidth(true);
    let scrollPosition = 0;

    $carousel.find(".carousel-control-next").on("click", function () {
      if (scrollPosition < carouselWidth - cardWidth * 3) {
        scrollPosition += cardWidth;
        $inner.animate({ scrollLeft: scrollPosition }, 800);
      } я
    });

    $carousel.find(".carousel-control-prev").on("click", function () {
      if (scrollPosition > 0) {
        scrollPosition -= cardWidth;
        $inner.animate({ scrollLeft: scrollPosition }, 800);
      }
    });

  } else {
    $(carousel).addClass("slide");
  }

});


document.querySelectorAll('[data-bs-toggle="tab"]').forEach(tab => {
  tab.addEventListener('shown.bs.tab', function () {

    document.querySelectorAll(".carousel").forEach((carousel) => {

      if (window.matchMedia("(min-width:576px)").matches) {

        let $carousel = $(carousel);
        let $inner = $carousel.find(".carousel-inner");
        let $items = $carousel.find(".carousel-item");

        let carouselWidth = $inner[0].scrollWidth;
        let cardWidth = $items.outerWidth(true);
        let scrollPosition = 0;

        $carousel.find(".carousel-control-next").off("click").on("click", function () {
          if (scrollPosition < carouselWidth - cardWidth * 3) {
            scrollPosition += cardWidth;
            $inner.animate({ scrollLeft: scrollPosition }, 800);
          }
        });

        $carousel.find(".carousel-control-prev").off("click").on("click", function () {
          if (scrollPosition > 0) {
            scrollPosition -= cardWidth;
            $inner.animate({ scrollLeft: scrollPosition }, 800);
          }
        });

      }

    });

  });
});

document.getElementById('togglePassword').addEventListener('click', function () {
  var input = document.getElementById('passwordInput');
  var icon = this.querySelector('i');
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.replace('bi-eye', 'bi-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.replace('bi-eye-slash', 'bi-eye');
  }
});

// ===== MOBILE DOTS =====

function initMobileDots() {

  if (!window.matchMedia("(max-width:575px)").matches) return;

  document.querySelectorAll(".carousel").forEach((carousel) => {

    if (carousel.querySelector(".carousel-dots-wrapper")) return;

    const items = carousel.querySelectorAll(".carousel-item");
    if (!items.length) return;

    let current = 0;

    const wrapper = document.createElement("div");
    wrapper.className = "carousel-dots-wrapper";

    items.forEach((item, index) => {

      const dot = document.createElement("div");
      dot.className = "carousel-dot";

      if (item.classList.contains("active")) {
        dot.classList.add("active");
        current = index;
      }

      dot.addEventListener("click", () => {

        items[current].classList.remove("active");
        wrapper.children[current].classList.remove("active");

        current = index;

        items[current].classList.add("active");
        wrapper.children[current].classList.add("active");
      });

      wrapper.appendChild(dot);
    });

    carousel.appendChild(wrapper);

  });
}

document.addEventListener("DOMContentLoaded", initMobileDots);

document.querySelectorAll('[data-bs-toggle="tab"]').forEach(tab => {
  tab.addEventListener("shown.bs.tab", initMobileDots);
});