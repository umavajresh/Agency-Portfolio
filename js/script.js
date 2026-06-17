
window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");

    if (header) {
        if (window.scrollY > 50) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }
    }
});

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        menuBtn.classList.toggle("active");
    });
}

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        if (navLinks) navLinks.classList.remove("active");
        if (menuBtn) menuBtn.classList.remove("active");
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: "smooth"
            });
        }
    });
});

const counters = document.querySelectorAll(".stat-box h3");

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const originalText = counter.innerText;

            const target = parseInt(
                originalText.replace(/[^0-9]/g, "")
            );

            let current = 0;

            const updateCounter = () => {

                current += Math.ceil(target / 100);

                if (current < target) {

                    if (originalText.includes("%")) {
                        counter.innerText = current + "%";
                    }
                    else if (originalText.includes("+")) {
                        counter.innerText = current + "+";
                    }
                    else {
                        counter.innerText = current;
                    }

                    requestAnimationFrame(updateCounter);

                } else {
                    counter.innerText = originalText;
                }
            };

            updateCounter();

            counterObserver.unobserve(counter);
        }
    });
}, {
    threshold: 0.5
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});

const revealItems = document.querySelectorAll(
    ".feature-card, .service-card, .portfolio-item, .blog-card"
);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.1
});

revealItems.forEach(item => {
    item.classList.add("hidden");
    revealObserver.observe(item);
});

console.log("Website Loaded Successfully");
const sections = document.querySelectorAll("section");
const navMenuLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navMenuLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });

});