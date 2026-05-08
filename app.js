const btnHamburger = document.querySelector(".hamburger");
const menuPanel = document.querySelector(".menu-panel");
const menuLinks = document.querySelectorAll(".menu-panel a");
const frameImage = document.querySelector("#frame");
const images = ["2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg" ];

let currentImageIndex = 0;

frameImage.addEventListener("click", () => {
    currentImageIndex++; //+1

    if(currentImageIndex >=5) {
        currentImageIndex = 0;
    }
    
    frameImage.src ="images/" + images[currentImageIndex];
    

});

btnHamburger.addEventListener("click", (event)=> {
    menuPanel.classList.toggle("active");
  
});


document.addEventListener("click", (event) => {
    if(!menuPanel.contains(event.target) && !btnHamburger.contains(event.target)) {
        menuPanel.classList.remove("active");
    }

})

menuLinks.forEach((link) => {
    
    link.addEventListener("click", () => {
        menuPanel.classList.remove("active")
    });

});