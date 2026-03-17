// Navbar scroll effect
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {
if (window.scrollY > 50) {
navbar.classList.add("scrolled");
} else {
navbar.classList.remove("scrolled");
}
});


// Menu filtering tabs
const tabs = document.querySelectorAll(".tab");
const items = document.querySelectorAll(".menu-item");

if (tabs.length > 0) {

tabs.forEach(tab => {

tab.addEventListener("click", () => {

tabs.forEach(btn => btn.classList.remove("active"));
tab.classList.add("active");

let category = tab.dataset.category;

items.forEach(item => {

if (item.classList.contains(category)) {
item.style.display = "flex";
} else {
item.style.display = "none";
}

});

});

});

}


// Gallery Lightbox (runs only if gallery exists)
const viewIcons = document.querySelectorAll(".overlay i");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const lightboxClose = document.querySelector(".lightbox-close");

if (lightbox && lightboxImg && lightboxClose) {

viewIcons.forEach(icon => {

icon.addEventListener("click", function (e) {

e.stopPropagation();

const img = this.closest(".gallery-item").querySelector("img");

if (img) {
lightboxImg.src = img.src;
lightbox.style.display = "flex";
}

});

});

lightboxClose.addEventListener("click", () => {
lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {
if (e.target === lightbox) {
lightbox.style.display = "none";
}
});

}


// Burger menu
const burger = document.querySelector(".burger");
const navLinks = document.querySelector(".nav-links");

if (burger && navLinks) {

burger.addEventListener("click", () => {
navLinks.classList.toggle("active");
});

}


// Scroll to top button
const scrollBtn = document.getElementById("scrollTop");

if (scrollBtn) {

window.addEventListener("scroll", () => {

if (window.scrollY > 300) {
scrollBtn.style.display = "flex";
} else {
scrollBtn.style.display = "none";
}

});

scrollBtn.addEventListener("click", () => {

window.scrollTo({
top: 0,
behavior: "smooth"
});

});

}

// Active navbar link
const navLinksAll = document.querySelectorAll(".nav-link");
const currentPage = window.location.pathname.split("/").pop();

navLinksAll.forEach(link => {

let linkPage = link.getAttribute("href");

if(linkPage === currentPage){
link.classList.add("active");
}

});

// Highlight menu and gallery when scrolling
const sections = document.querySelectorAll("section");
const navLi = document.querySelectorAll(".nav-links li a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop = section.offsetTop;
const sectionHeight = section.clientHeight;

if(pageYOffset >= sectionTop - 200){
current = section.getAttribute("id");
}

});

navLi.forEach(a => {

a.classList.remove("active");

if(a.getAttribute("href") === "index.html#" + current){
a.classList.add("active");
}

});

});