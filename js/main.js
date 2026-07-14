// La Smala Pradel — script commun (menu mobile + visionneuse d'images)

document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("nav.main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
  }

  // Visionneuse : tout <img> avec la classe "zoomable" s'ouvre en grand
  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    var lbImg = lightbox.querySelector("img");
    var lbCaption = lightbox.querySelector(".lb-caption");
    var lbClose = lightbox.querySelector(".lb-close");

    document.querySelectorAll("img.zoomable").forEach(function (img) {
      img.addEventListener("click", function () {
        lbImg.src = img.getAttribute("data-full") || img.src;
        lbCaption.textContent = img.getAttribute("data-caption") || "";
        lightbox.classList.add("open");
      });
    });

    function closeLightbox() {
      lightbox.classList.remove("open");
      lbImg.src = "";
    }

    lbClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
    });
  }
});
