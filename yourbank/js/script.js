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
        $inner.animate({ scrollLeft: scrollPosition }, 400);
      }
    });

    $carousel.find(".carousel-control-prev").on("click", function () {
      if (scrollPosition > 0) {
        scrollPosition -= cardWidth;
        $inner.animate({ scrollLeft: scrollPosition }, 400);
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
            $inner.animate({ scrollLeft: scrollPosition }, 400);
          }
        });

        $carousel.find(".carousel-control-prev").off("click").on("click", function () {
          if (scrollPosition > 0) {
            scrollPosition -= cardWidth;
            $inner.animate({ scrollLeft: scrollPosition }, 400);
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