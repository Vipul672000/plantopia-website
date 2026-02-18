 new WOW().init();
			  
			$(document).ready(function () {
            $('.dropdown').hover(function () {
                $(this).addClass('show');
                $(this).find('.dropdown-menu').addClass('show');
            }, function () {
                $(this).removeClass('show');
                $(this).find('.dropdown-menu').removeClass('show');
				});
			});0
			
			var slider = $('.featured-slider');
					slider.owlCarousel({
					items:5,
					loop:true,
					margin:10,
					autoplay:true,
					autoplayTimeout:1000,
					autoplayHoverPause:true
					 
				});

			
			$(document).ready(function(){
				$("#testimonial-slider").owlCarousel({
					items:3,
					pagination:true,
					loop:true,
					autoplay:true,
					autoplayTimeout:1000,
					responsive:{
					0:{
						items:1
					},
					600:{
						items:2
					},
					1000:{
						items:3
					}
				}
				});
			});