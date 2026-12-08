
// =====================================
// PORTFOLIO JAVASCRIPT
// =====================================

// Display a welcome message in the browser console
console.log("Welcome to Arun Indhu's Portfolio!");

// =====================================
// SMOOTH NAVIGATION
// =====================================

const navigationLinks = document.querySelectorAll('.nav-links a');

navigationLinks.forEach(function (link) {

    link.addEventListener('click', function () {

        console.log("Navigation: " + link.textContent);

    });

});

// =====================================
// PROJECT CARD ANIMATION
// =====================================

const projectCards = document.querySelectorAll('.project-card');

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

        }

    });

}, {
    threshold: 0.15
});

projectCards.forEach(function (card) {

    observer.observe(card);

});

// =====================================
// FOOTER YEAR
// =====================================

const footer = document.querySelector('.footer');

if (footer) {

    const year = new Date().getFullYear();

    footer.innerHTML = `
        <p>© ${year} Arun Indhu M | Embedded Systems & IoT Portfolio</p>
        <p>Learning Today, Building Tomorrow!</p>
    `;

}
