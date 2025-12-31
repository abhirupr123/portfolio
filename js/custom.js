(function ($) {

  "use strict";

    // COLOR MODE
    $('.color-mode').click(function(){
        $('.color-mode-icon').toggleClass('active')
        $('body').toggleClass('dark-mode')
    })

    // HEADER
    $(".navbar").headroom();

    // PROJECT CAROUSEL (Home page)
    $('.owl-carousel').owlCarousel({
    	items: 1,
	    loop: true,
	    margin: 20,
	    nav: true,
	    dots: true,
	    autoplay: true,
	    autoplayTimeout: 5000,
	    autoplayHoverPause: true,
	    smartSpeed: 1000,
	    responsive: {
	        0: {
	            items: 1
	        },
	        768: {
	            items: 1
	        },
	        992: {
	            items: 1
	        }
	    }
	});

    // PROJECT DETAIL CAROUSEL (New)
    $('.project-detail-carousel').owlCarousel({
      items: 1,
      loop: true,
      margin: 0,
      nav: true,
      dots: true,
      autoplay: true,
      autoplayTimeout: 3000,
      autoplayHoverPause: true,
      smartSpeed: 800,
      animateOut: 'fadeOut'
	});

    // SMOOTHSCROLL
    $(function() {
      $('.nav-link, .custom-btn-link').on('click', function(event) {
        var $anchor = $(this);
        var target = $($anchor.attr('href'));
        
        if (target.length) {
          $('html, body').stop().animate({
              scrollTop: target.offset().top - 80
          }, 1000, 'easeInOutQuart');
          event.preventDefault();
        }
      });
    });  

    // TOOLTIP
    $('.social-links a').tooltip();

    // Add easing function for smooth scrolling
    $.easing.easeInOutQuart = function (x, t, b, c, d) {
        if ((t/=d/2) < 1) return c/2*t*t*t*t + b;
        return -c/2 * ((t-=2)*t*t*t - 2) + b;
    };

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Handle loading screen
    window.addEventListener('load', function() {
            const loadingScreen = document.getElementById('loading-screen');
            if (loadingScreen) {
                loadingScreen.classList.add('hidden');
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }
    });

})(jQuery);
