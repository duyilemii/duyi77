 const backToTop = document.getElementById("backToTop"); 
  
  window.onscroll = function () {
    const isMobile = window.innerWidth <= 768; // treat ≤768px as mobile
    if (!isMobile && (document.body.scrollTop > 2000 || document.documentElement.scrollTop > 2000)) {
      backToTop.style.display = "block";
    } else {
      backToTop.style.display = "none";
    }
  };


  backToTop.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
