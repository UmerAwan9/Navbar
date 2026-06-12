const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const dropdown = document.querySelector(".dropdown");

menuBtn.onclick = () => {
    navLinks.classList.toggle("active");
};

// Mobile Dropdown

dropdown.onclick = () => {

    if(window.innerWidth <= 950){
    dropdown.classList.toggle("active");
    }

};