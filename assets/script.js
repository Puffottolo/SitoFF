const slidesContainer = document.querySelector('.slides');
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
const indicatorsContainer = document.querySelector('.carousel-indicators');
let currentIndex = 0;
let slideInterval;

function createIndicators() {
    for (let index = 0; index < totalSlides; index++) {
        const indicator = document.createElement('button');
        indicator.type = 'button';
        indicator.className = 'carousel-indicator';
        indicator.setAttribute('aria-label', `Vai all'immagine ${index + 1} di ${totalSlides}`);
        indicator.addEventListener('click', () => goToSlide(index));
        indicatorsContainer.appendChild(indicator);
    }
    updateIndicators();
}

function updateIndicators() {
    const visibleIndex = currentIndex % totalSlides;
    const indicators = indicatorsContainer.querySelectorAll('.carousel-indicator');
    indicators.forEach((indicator, index) => {
        const active = index === visibleIndex;
        indicator.classList.toggle('active', active);
        indicator.setAttribute('aria-current', active ? 'true' : 'false');
    });
}

function goToSlide(index) {
    currentIndex = index;
    slidesContainer.style.transition = 'transform 1s ease-in-out';
    slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
    updateIndicators();
}

// Duplica le slide per creare un effetto infinito
function duplicateSlides() {
    for (const slide of slides) {
        const clone = slide.cloneNode();
        clone.loading = 'lazy';
        clone.removeAttribute('fetchpriority');
        clone.setAttribute('aria-hidden', 'true');
        slidesContainer.append(clone);
    }
    slidesContainer.classList.add('duplicate');
}

// Avvia lo slideshow
function startSlideshow() {
    slideInterval = setInterval(nextSlide, 3000); // Cambia slide ogni 4 secondi
}

// Ferma lo slideshow
function stopSlideshow() {
    clearInterval(slideInterval);
}

// Avvia e gestisci lo slideshow infinito
function initSlideshow() {
    createIndicators();
    duplicateSlides();
    startSlideshow();
}

function nextSlide() {
    const slidesWidth = slidesContainer.offsetWidth / 2; // Dato che abbiamo duplicato, la larghezza è divisa per 2
    if (currentIndex >= totalSlides) {
        slidesContainer.style.transition = 'none'; // Disattiva la transizione per il reset
        slidesContainer.style.transform = `translateX(0)`; // Torna alla prima immagine
        currentIndex = 0; // Ripristina l'indice
        setTimeout(() => {
            slidesContainer.style.transition = 'transform 1s ease-in-out'; // Riattiva la transizione
            currentIndex++;
            slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
            updateIndicators();
        }, 50);
    } else {
        currentIndex++;
        slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
        updateIndicators();
    }
}

function prevSlide() {
    if (currentIndex <= 0) {
        slidesContainer.style.transition = 'none'; // Disattiva la transizione per il reset
        slidesContainer.style.transform = `translateX(-${totalSlides * 100}%)`; // Vai all'ultimo gruppo di immagini
        currentIndex = totalSlides - 1; // Ripristina l'indice
        setTimeout(() => {
            slidesContainer.style.transition = 'transform 1s ease-in-out'; // Riattiva la transizione
            slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
        }, 50);
    } else {
        currentIndex--;
        slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
    }
    updateIndicators();
}

function updateSlidePosition() {
    slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
    updateIndicators();
}

// Eventi di navigazione con passive event listeners
const rightArrow = document.querySelector('.arrow.right');
const leftArrow = document.querySelector('.arrow.left');

rightArrow.addEventListener('click', nextSlide);
leftArrow.addEventListener('click', prevSlide);

// Gestione dello scorrimento automatico
rightArrow.addEventListener('mouseenter', stopSlideshow);
leftArrow.addEventListener('mouseenter', stopSlideshow);
rightArrow.addEventListener('mouseleave', startSlideshow);
leftArrow.addEventListener('mouseleave', startSlideshow);

// Inizializza lo slideshow
initSlideshow();


// Magic Island
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 110) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});


const menu = document.getElementById('menu');
const menuButton = document.querySelector('.menu-icon');
const desktopLayout = window.matchMedia('(min-width: 1024px)');

function updateMenuState() {
    const isOpen = menu.classList.contains('active');
    menu.inert = !desktopLayout.matches && !isOpen;
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Chiudi il menu' : 'Apri il menu');
}

function toggleMenu() {
    menu.classList.toggle('active');
    updateMenuState();
}

menu.addEventListener('click', event => {
    if (!desktopLayout.matches && menu.classList.contains('active') && event.target.closest('a[href]')) {
        toggleMenu();
    }
});

desktopLayout.addEventListener('change', updateMenuState);
updateMenuState();

const openingHours = document.querySelector('.opening-hours');

function updateOpeningHoursWidth() {
    if (!desktopLayout.matches) return;

    // Measure the text after it has wrapped at the available width.
    openingHours.style.removeProperty('--opening-hours-width');
    const table = openingHours.getBoundingClientRect();
    const scale = table.width / parseFloat(getComputedStyle(openingHours).width);
    const range = document.createRange();
    const rowWidths = Array.from(openingHours.querySelectorAll('td'), cell => {
        range.selectNodeContents(cell);
        const contentWidth = (range.getBoundingClientRect().right - table.left) / scale;
        return contentWidth + parseFloat(getComputedStyle(cell).paddingRight);
    });
    openingHours.style.setProperty('--opening-hours-width', `${Math.ceil(Math.max(...rowWidths))}px`);
}

if (openingHours) {
    new ResizeObserver(updateOpeningHoursWidth).observe(openingHours.parentElement);
    desktopLayout.addEventListener('change', updateOpeningHoursWidth);
    document.fonts.ready.then(updateOpeningHoursWidth);
}

const mapPreview = document.getElementById('map-preview');
const mapContent = document.getElementById('map-content');

if (mapPreview && mapContent) {
    const loadMapButton = document.getElementById('load-map');
    const unloadMapButton = document.getElementById('unload-map');

    loadMapButton.addEventListener('click', () => {
        if (!mapContent.hidden) return;

        const mapFrame = document.createElement('iframe');
        mapFrame.className = 'location-map';
        mapFrame.title = 'Mappa Franchioni Fabio & C. S.N.C.';
        mapFrame.referrerPolicy = 'no-referrer';
        mapFrame.allowFullscreen = true;
        mapFrame.src = mapContent.dataset.src;
        mapContent.append(mapFrame);

        mapContent.hidden = false;
        mapPreview.hidden = true;
        unloadMapButton.focus();
    });

    unloadMapButton.addEventListener('click', () => {
        mapContent.querySelector('iframe')?.remove();
        mapPreview.hidden = false;
        mapContent.hidden = true;
        loadMapButton.focus();
    });

    loadMapButton.hidden = false;
}


document.addEventListener('DOMContentLoaded', () => {
    const loadingScreen = document.getElementById('loading-screen');

    // Dissolvi la schermata prima di rimuoverla.
    setTimeout(() => {
        loadingScreen.classList.add('is-hiding');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 200);
    }, 1650);
});


const copyrightYear = document.getElementById('copyright-year');
if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
        prevSlide();
    } else if (event.key === 'ArrowRight') {
        nextSlide();
    } else if (event.key === 'Escape' && !desktopLayout.matches && menu.classList.contains('active')) {
        if (menu.contains(document.activeElement)) {
            menuButton.focus();
        }
        toggleMenu();
    }
});

function updateDiscoverLinkVisibility() {
    const scrollContent = document.getElementById('scroll-content');
    const slideshow = document.querySelector('.slideshow-container');

    if (!scrollContent || !slideshow) return;

    const carouselBottom = slideshow.getBoundingClientRect().bottom;
    const fadeDistance = 120;

    let opacity;

    if (carouselBottom >= window.innerHeight) {
        opacity = 1;
    } else {
        const fadeEnd = window.innerHeight - fadeDistance;
        opacity = Math.max(0, Math.min(1, (carouselBottom - fadeEnd) / fadeDistance));
    }

    scrollContent.style.opacity = opacity;

    const discoverLink = scrollContent.querySelector('a');
    const isVisible = opacity > 0;
    scrollContent.style.pointerEvents = isVisible ? 'auto' : 'none';
    scrollContent.setAttribute('aria-hidden', isVisible ? 'false' : 'true');

    if (discoverLink) {
        discoverLink.tabIndex = isVisible ? 0 : -1;
    }
}

window.addEventListener('scroll', updateDiscoverLinkVisibility);
window.addEventListener('resize', updateDiscoverLinkVisibility);
document.addEventListener('DOMContentLoaded', updateDiscoverLinkVisibility);
