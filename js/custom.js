(function ($) {

  "use strict";

    // COLOR MODE
    $('.color-mode').click(function(){
        $('.color-mode-icon').toggleClass('active')
        $('body').toggleClass('dark-mode')
    })

    // HEADER
    $(".navbar").headroom();

    // PROJECT CAROUSEL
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
        setTimeout(() => {
            const loadingScreen = document.getElementById('loading-screen');
            if (loadingScreen) {
                loadingScreen.classList.add('hidden');
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }
        }, 1000);
    });

    // Observe elements for animation
    document.addEventListener('DOMContentLoaded', function() {
        const animateElements = document.querySelectorAll('.card, .timeline-wrapper, .contact-form, .contact-info');
        animateElements.forEach(el => {
            el.classList.add('loading');
            observer.observe(el);
        });
    });

    // Enhanced navbar active state
    $(window).scroll(function() {
        var scrollDistance = $(window).scrollTop();
        
        $('section').each(function(i) {
            if ($(this).position().top - 100 <= scrollDistance) {
                $('.navbar-nav .nav-link.active').removeClass('active');
                $('.navbar-nav .nav-link').eq(i).addClass('active');
            }
        });
    }).scroll();

    // Parallax effect for background elements
    $(window).scroll(function() {
        var scrolled = $(this).scrollTop();
        var parallax = $('.about-image');
        var speed = 0.5;
        
        parallax.css('transform', 'translateY(' + (scrolled * speed) + 'px)');
    });

    // Enhanced button hover effects
    $('.custom-btn').hover(
        function() {
            $(this).addClass('btn-hover');
        },
        function() {
            $(this).removeClass('btn-hover');
        }
    );

    // Typing animation for animated text
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Initialize typing animation when page loads
    $(document).ready(function() {
        const animatedItems = document.querySelectorAll('.animated-item');
        let currentIndex = 0;
        let prevIndex = null;

        function animateText() {
            if (animatedItems.length > 0) {
                // Remove all classes
                animatedItems.forEach((item, idx) => {
                    item.classList.remove('active', 'inactive');
                    if (idx === currentIndex) {
                        item.classList.add('active');
                    } else if (idx === prevIndex) {
                        item.classList.add('inactive');
                    }
                });
                prevIndex = currentIndex;
                currentIndex = (currentIndex + 1) % animatedItems.length;
                setTimeout(animateText, 3000);
            }
        }
        // Start animation after a delay
        setTimeout(animateText, 1000);
    });

    // Enhanced form validation and submission
    $('.contact-form form').on('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const submitBtn = $(this).find('.submit-btn');
        const originalText = submitBtn.val();
        
        // Show loading state
        submitBtn.val('Sending...').prop('disabled', true);
        
        // Simulate form submission (replace with actual form handling)
        setTimeout(() => {
            submitBtn.val('Message Sent!').addClass('success');
            
            setTimeout(() => {
                submitBtn.val(originalText).prop('disabled', false).removeClass('success');
                this.reset();
            }, 2000);
        }, 1500);
    });

    // Enhanced card hover effects
    $('.card').hover(
        function() {
            $(this).find('.card-header').addClass('header-hover');
        },
        function() {
            $(this).find('.card-header').removeClass('header-hover');
        }
    );

    // Smooth reveal animation for timeline
    function revealTimeline() {
        const timelineItems = document.querySelectorAll('.timeline-wrapper');
        
        timelineItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('timeline-reveal');
            }, index * 200);
        });
    }

    // Trigger timeline animation when resume section is in view
    const resumeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                revealTimeline();
                resumeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const resumeSection = document.querySelector('#resume');
    if (resumeSection) {
        resumeObserver.observe(resumeSection);
    }

    // Enhanced mobile menu
    $('.navbar-toggler').on('click', function() {
        $(this).toggleClass('active');
        $('.navbar-collapse').toggleClass('show');
    });

    // Close mobile menu when clicking on a link
    $('.navbar-nav .nav-link').on('click', function() {
        $('.navbar-collapse').removeClass('show');
        $('.navbar-toggler').removeClass('active');
    });

    // Add loading animation to images
    $('img').on('load', function() {
        $(this).addClass('image-loaded');
    });

    // Enhanced scroll to top functionality
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $('.scroll-to-top').fadeIn();
        } else {
            $('.scroll-to-top').fadeOut();
        }
    });

    // Add scroll to top button if not exists
    if (!$('.scroll-to-top').length) {
        $('body').append('<button class="scroll-to-top" style="position: fixed; bottom: 20px; right: 20px; background: var(--primary-color); color: white; border: none; border-radius: 50%; width: 50px; height: 50px; font-size: 20px; cursor: pointer; opacity: 0; transition: all 0.3s ease; z-index: 1000;"><i class="fas fa-arrow-up"></i></button>');
    }

    $('.scroll-to-top').on('click', function() {
        $('html, body').animate({
            scrollTop: 0
        }, 800, 'easeInOutQuart');
    });

    // Enhanced project gallery
    $('.project-info img, .project-info video').on('click', function() {
        const src = $(this).attr('src');
        const type = $(this).is('video') ? 'video' : 'image';
        
        // Create modal for full-size view
        const modal = $(`
            <div class="project-modal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); display: flex; align-items: center; justify-content: center; z-index: 9999; cursor: pointer;">
                <div style="max-width: 90%; max-height: 90%;">
                    ${type === 'video' ? `<video src="${src}" controls style="max-width: 100%; max-height: 100%;"></video>` : `<img src="${src}" style="max-width: 100%; max-height: 100%; object-fit: contain;">`}
                </div>
            </div>
        `);
        
        $('body').append(modal);
        
        modal.on('click', function() {
            $(this).remove();
        });
    });

    // Initialize particles.js
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#6366f1'
                },
                shape: {
                    type: 'circle',
                    stroke: {
                        width: 0,
                        color: '#000000'
                    }
                },
                opacity: {
                    value: 0.5,
                    random: false,
                    anim: {
                        enable: false,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: false,
                        speed: 40,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#6366f1',
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 6,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'repulse'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 400,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    bubble: {
                        distance: 400,
                        size: 40,
                        duration: 2,
                        opacity: 8,
                        speed: 3
                    },
                    repulse: {
                        distance: 200,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 4
                    },
                    remove: {
                        particles_nb: 2
                    }
                }
            },
            retina_detect: true
        });
    }

    // Add CSS for new animations
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            animation: fadeInUp 0.8s ease forwards;
        }
        
        .timeline-reveal {
            animation: slideInLeft 0.6s ease forwards;
        }
        
        .header-hover {
            transform: scale(1.02);
        }
        
        .btn-hover {
            transform: translateY(-3px) !important;
        }
        
        .success {
            background: var(--accent-color) !important;
        }
        
        .image-loaded {
            animation: fadeIn 0.5s ease;
        }
        
        .scroll-to-top:hover {
            transform: translateY(-3px);
            box-shadow: var(--shadow-lg);
        }
        
        @keyframes slideInLeft {
            from {
                opacity: 0;
                transform: translateX(-50px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        .project-modal {
            animation: fadeIn 0.3s ease;
        }
    `;
    document.head.appendChild(style);

})(jQuery);
