$(function () {
  const $menuToggle = $("#menuToggle");
  const $navLinks = $("#navLinks");
  const $navAnchors = $(".nav-links a");
  const $backToTop = $("#backToTop");
  const $sections = $("main section");

  // Toggle mobile navigation menu.
  $menuToggle.on("click", function () {
    $navLinks.toggleClass("open");
  });

  $navAnchors.on("click", function () {
    $navLinks.removeClass("open");
  });

  // Smooth scroll behavior for internal links.
  $('a[href^="#"]').on("click", function (event) {
    const targetId = $(this).attr("href");
    const $target = $(targetId);

    if ($target.length) {
      event.preventDefault();
      $("html, body").animate(
        {
          scrollTop: $target.offset().top - 66,
        },
        550
      );
    }
  });

  // Animate skill bars when visible.
  let skillAnimated = false;
  function animateSkillBars() {
    if (skillAnimated) {
      return;
    }

    const skillsSection = $("#skills");
    if (!skillsSection.length) {
      return;
    }

    const sectionTop = skillsSection.offset().top;
    const windowBottom = $(window).scrollTop() + $(window).height();

    if (windowBottom > sectionTop + 80) {
      $(".progress span").each(function () {
        const targetWidth = $(this).data("width");
        $(this).animate({ width: targetWidth }, 900);
      });
      skillAnimated = true;
    }
  }

  function setActiveNav() {
    const scrollPosition = $(window).scrollTop() + 90;

    $sections.each(function () {
      const $section = $(this);
      const sectionTop = $section.offset().top;
      const sectionBottom = sectionTop + $section.outerHeight();
      const sectionId = $section.attr("id");

      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        $navAnchors.removeClass("active");
        $('.nav-links a[href="#' + sectionId + '"]').addClass("active");
      }
    });
  }

  function toggleBackToTop() {
    if ($(window).scrollTop() > 350) {
      $backToTop.fadeIn(200);
    } else {
      $backToTop.fadeOut(200);
    }
  }

  $backToTop.on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 550);
  });

  $("#contactForm").on("submit", function (event) {
    event.preventDefault();
    $("#formMessage").text("Thanks! Your message has been received.");
    this.reset();
  });

  $("#year").text(new Date().getFullYear());

  $(window).on("scroll", function () {
    animateSkillBars();
    setActiveNav();
    toggleBackToTop();
  });

  animateSkillBars();
  setActiveNav();
  toggleBackToTop();
});
