// =============================
// Wait Until Page Loads
// =============================

document.addEventListener("DOMContentLoaded", () => {

    // =============================
    // Mobile Menu Toggle
    // =============================

    const menuBtn = document.querySelector(".menu");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });

    }

    // Close menu after clicking link

    const navItems = document.querySelectorAll(".nav-links a");

    navItems.forEach(item => {

        item.addEventListener("click", () => {

            if (navLinks) {

                navLinks.classList.remove("active");

            }

        });

    });



    // =============================
    // Sticky Navbar
    // =============================

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (!navbar) return;

        if (window.scrollY > 60) {

            navbar.classList.add("sticky");

        } else {

            navbar.classList.remove("sticky");

        }

    });



    // =============================
    // Smooth Scroll
    // =============================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                e.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });



    // =============================
    // Counter Animation
    // =============================

    const counters = document.querySelectorAll(".impact-box h2");

    let started = false;

    function startCounter() {

        if (started) return;

        counters.forEach(counter => {

            const target = parseInt(counter.textContent.replace(/\D/g, ""));

            let count = 0;

            const speed = Math.max(1, Math.floor(target / 100));

            const interval = setInterval(() => {

                count += speed;

                if (count >= target) {

                    counter.textContent = target + "+";

                    clearInterval(interval);

                } else {

                    counter.textContent = count + "+";

                }

            }, 20);

        });

        started = true;

    }

    const impact = document.querySelector(".impact");

    if (impact) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > impact.offsetTop - 400) {

                startCounter();

            }

        });

    }



    // =============================
    // Scroll Reveal
    // =============================

    const revealItems = document.querySelectorAll(

        ".card,.gallery-item,.testimonial-card,.about-img,.about-text,.donate-left,.donate-right"

    );

    function reveal() {

        revealItems.forEach(item => {

            const top = item.getBoundingClientRect().top;

            if (top < window.innerHeight - 120) {

                item.classList.add("show");

            }

        });

    }

    reveal();

    window.addEventListener("scroll", reveal);



    // =============================
    // Gallery Popup
    // =============================

    const galleryImages = document.querySelectorAll(".gallery-item img");

    galleryImages.forEach(image => {

        image.addEventListener("click", () => {

            const popup = document.createElement("div");

            popup.className = "popup";

            popup.innerHTML = `

            <div class="popup-content">

                <span class="close">&times;</span>

                <img src="${image.src}" alt="">

            </div>

            `;

            document.body.appendChild(popup);

            popup.querySelector(".close").onclick = () => popup.remove();

            popup.onclick = e => {

                if (e.target === popup) {

                    popup.remove();

                }

            };

        });

    });



    // =============================
    // Back To Top Button
    // =============================

    const topBtn = document.createElement("button");

    topBtn.innerHTML = "↑";

    topBtn.className = "top-btn";

    document.body.appendChild(topBtn);

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            topBtn.classList.add("show-top");

        } else {

            topBtn.classList.remove("show-top");

        }

    });

    topBtn.onclick = () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    };

});

const slides = document.querySelectorAll(".slide");

let current = 0;

// First image visible
slides[current].classList.add("active");

setInterval(() => {

    // Next image
    let next = (current + 1) % slides.length;

    // Show next first
    slides[next].classList.add("active");

    // After fade, hide previous
    setTimeout(() => {
        slides[current].classList.remove("active");
        current = next;
    }, 800);

}, 3000);