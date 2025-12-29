document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       SAFE SELECTOR
    ========================= */
    const $ = (id) => document.getElementById(id);

    /* =========================
       HAMBURGER MENU
    ========================= */
    const navMenu = $("navMenu");

    window.toggleMenu = () => {
        if (navMenu) navMenu.classList.toggle("active");
    };

    document.querySelectorAll(".nav-menu a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu?.classList.remove("active");
        });
    });

    /* =========================
       JAM DIGITAL NAVBAR
    ========================= */
    const jamNavbar = $("jam-navbar");

    if (jamNavbar) {
        const updateJam = () => {
            const now = new Date();
            jamNavbar.textContent =
                now.toLocaleDateString("id-ID", {
                    weekday: "short",
                    day: "2-digit",
                    month: "short"
                }) +
                " • " +
                now.toLocaleTimeString("id-ID");
        };

        updateJam();
        setInterval(updateJam, 1000);
    }

    /* =========================
       MODAL BOOKING
    ========================= */
    const modal = $("bookingModal");
    const selectedTutor = $("selectedTutor");
    const bookingForm = $("bookingForm");

    let tutorDipilih = "";
    let tutorWA = "";

    window.openBooking = (button) => {
        if (!modal || !bookingForm) return;

        if (button) {
            tutorDipilih = button.dataset.tutor;
            tutorWA = button.dataset.wa;

            selectedTutor.textContent =
                `Tutor: ${button.dataset.tutor} | ${button.dataset.mapel} | ${button.dataset.level}`;
        }

        modal.style.display = "flex";

        // Load saved data
        bookingForm.nama.value = localStorage.getItem("nama") || "";
        bookingForm.email.value = localStorage.getItem("email") || "";
    };

    window.closeBooking = () => {
        if (!modal || !bookingForm) return;
        modal.style.display = "none";
        bookingForm.reset();
    };

    window.addEventListener("click", e => {
        if (e.target === modal) closeBooking();
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") closeBooking();
    });

    bookingForm?.addEventListener("submit", e => {
        e.preventDefault();

        const nama = bookingForm.nama.value.trim();
        const email = bookingForm.email.value.trim();
        const tanggal = bookingForm.tanggal.value;

        if (!nama || !email || !tanggal || !tutorDipilih) {
            alert("Lengkapi semua data dulu ya 🙏");
            return;
        }

        localStorage.setItem("nama", nama);
        localStorage.setItem("email", email);

        const pesan = `Halo Admin 👋
Saya ingin booking tutor.

Nama: ${nama}
Email: ${email}
Tutor: ${tutorDipilih}
Tanggal: ${tanggal}`;

        window.open(
            `https://wa.me/${tutorWA}?text=${encodeURIComponent(pesan)}`,
            "_blank"
        );

        closeBooking();
    });

    /* =========================
       FADE IN ON SCROLL
    ========================= */
    const fadeEls = document.querySelectorAll(".fade-in");

    if (fadeEls.length) {
        const fadeObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    fadeObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        fadeEls.forEach(el => fadeObserver.observe(el));
    }

    /* =========================
       SCROLL PROGRESS BAR
    ========================= */
    const progressBar = $("scroll-progress");

    if (progressBar) {
        window.addEventListener("scroll", () => {
            const scrollTop = window.scrollY;
            const height =
                document.documentElement.scrollHeight - window.innerHeight;
            progressBar.style.width = (scrollTop / height) * 100 + "%";
        });
    }

    /* =========================
       ACTIVE NAVBAR
    ========================= */
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-menu a");

    if (sections.length && navLinks.length) {
        window.addEventListener("scroll", () => {
            let current = "";

            sections.forEach(section => {
                if (window.scrollY >= section.offsetTop - 150) {
                    current = section.id;
                }
            });

            navLinks.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${current}`) {
                    link.classList.add("active");
                }
            });
        });
    }

    /* =========================
       SEARCH TUTOR
    ========================= */
    const searchForm = $("searchForm");
    const searchInput = $("searchInput");

    searchForm?.addEventListener("submit", e => {
        e.preventDefault();

        const keyword = searchInput.value.toLowerCase().trim();
        const tutors = document.querySelectorAll(".tutor-card");

        let found = false;

        tutors.forEach(card => {
            card.classList.remove("highlight");

            const nama = card.dataset.nama;
            const mapel = card.dataset.mapel;

            if (!found && (nama.includes(keyword) || mapel.includes(keyword))) {
                found = true;
                card.classList.add("highlight");

                $("tutors")?.scrollIntoView({ behavior: "smooth" });
            }
        });

        if (!found) alert("Tutor tidak ditemukan 😥");
    });

});
/* =========================
   NAVBAR AUTO BLUR ON SCROLL
========================= */
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});
// ================= FAQ ACCORDION =================
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const content = header.nextElementSibling;

        // Tutup semua accordion lain
        accordionHeaders.forEach(h => {
            if(h !== header) {
                h.nextElementSibling.style.maxHeight = null;
            }
        });

        // Toggle current
        if(content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
});
