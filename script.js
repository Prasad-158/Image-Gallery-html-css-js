// ===========================
// SELECT ELEMENTS
// ===========================

const cards = document.querySelectorAll(".card");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchBox = document.getElementById("searchBox");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const caption = document.getElementById("caption");

const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

const darkModeBtn = document.getElementById("darkModeBtn");

let currentIndex = 0;
let visibleCards = [...cards];

// ===========================
// FILTER FUNCTION
// ===========================

function filterGallery() {

    const searchText = searchBox.value.toLowerCase();

    const activeButton = document.querySelector(".filter-btn.active");

    const category = activeButton.dataset.category;

    visibleCards = [];

    cards.forEach(card => {

        const animal = card.dataset.name.toLowerCase();

        const animalCategory = card.dataset.category;

        const matchCategory =
            category === "all" || animalCategory === category;

        const matchSearch =
            animal.includes(searchText);

        if (matchCategory && matchSearch) {

            card.style.display = "block";

            visibleCards.push(card);

        } else {

            card.style.display = "none";

        }

    });

}

// ===========================
// CATEGORY BUTTONS
// ===========================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        filterGallery();

    });

});

// ===========================
// SEARCH
// ===========================

searchBox.addEventListener("keyup", filterGallery);

// ===========================
// LIGHTBOX
// ===========================

function openLightbox(index) {

    currentIndex = index;

    const img =
        visibleCards[currentIndex].querySelector("img");

    lightbox.style.display = "flex";

    lightboxImg.src = img.src;

    caption.innerHTML =
        visibleCards[currentIndex].dataset.name.toUpperCase();

}

// ===========================
// IMAGE CLICK
// ===========================

cards.forEach(card => {

    card.addEventListener("click", () => {

        const index = visibleCards.indexOf(card);

        if(index !== -1){

            openLightbox(index);

        }

    });

});

// ===========================
// CLOSE
// ===========================

closeBtn.onclick = () => {

    lightbox.style.display = "none";

};

// ===========================
// NEXT
// ===========================

nextBtn.onclick = () => {

    currentIndex++;

    if(currentIndex >= visibleCards.length){

        currentIndex = 0;

    }

    openLightbox(currentIndex);

};

// ===========================
// PREVIOUS
// ===========================

prevBtn.onclick = () => {

    currentIndex--;

    if(currentIndex < 0){

        currentIndex = visibleCards.length - 1;

    }

    openLightbox(currentIndex);

};

// ===========================
// CLICK OUTSIDE
// ===========================

lightbox.addEventListener("click", (e)=>{

    if(e.target === lightbox){

        lightbox.style.display = "none";

    }

});

// ===========================
// KEYBOARD
// ===========================

document.addEventListener("keydown",(e)=>{

    if(lightbox.style.display==="flex"){

        if(e.key==="ArrowRight"){

            nextBtn.click();

        }

        if(e.key==="ArrowLeft"){

            prevBtn.click();

        }

        if(e.key==="Escape"){

            lightbox.style.display="none";

        }

    }

});

// ===========================
// DARK MODE
// ===========================

darkModeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        darkModeBtn.innerHTML="☀ Light Mode";

    }

    else{

        darkModeBtn.innerHTML="🌙 Dark Mode";

    }

});

// ===========================
// INITIAL FILTER
// ===========================

filterGallery();