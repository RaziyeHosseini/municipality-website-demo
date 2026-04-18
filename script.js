document.addEventListener("DOMContentLoaded", function() {
  const hovlocDiv = document.querySelector(".R-location");
  const gizliDiv = document.getElementById("gizliDiv");
  const iconClose = document.getElementById("iconClose");

  hovlocDiv.addEventListener("click", function() {
   
    if (gizliDiv.style.display !== "none") {
      gizliDiv.style.display = "none";
      return;
    }

   
    gizliDiv.style.display = "block";
  });

  iconClose.addEventListener("click", function() {
   
    gizliDiv.style.display = "none";
  });
});


const nextIcon = '<img src="left.png">';
const prevIcon = '<img src="left.png">';


  $(document).ready(function () {
    $("#Baskan .BaskanClass").owlCarousel({
      items: 1, 
      loop: true, 
      autoplay: true, 
      autoplayTimeout: 3000,
      autoplayHoverPause: true, 
      nav: true,
      navText:[
        nextIcon,
        prevIcon
      ],
    });
  });


/*  OMUR */


  $(document).ready(function () {
    $("#projelerCarousel .projeler-carousel").owlCarousel({
      items: 1, // Set the number of items to show per slide (1 in this case)
      loop: true, // Enable looping of slides
      autoplay: true, // Enable autoplay
      autoplayTimeout: 3000, // Set autoplay interval (in milliseconds)
      autoplayHoverPause: true, // Pause autoplay on hover
      nav: true,
      dots: false,
      responsive: {
        0: {
          items: 1
        },
        600: {
          items: 3
        },
        1000: {
          items: 5
        }
      },
    });
  });