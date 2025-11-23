// script.js

document.addEventListener("DOMContentLoaded", () => {
    // ===== Tema-växling =====
    const themeToggle = document.getElementById("themeToggle");
    const body = document.body;

    // Försök läsa tidigare valt tema från localStorage
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        body.classList.add("light-theme");
        themeToggle.textContent = "🌙 Mörkt läge";
    } else {
        themeToggle.textContent = "☀️ Ljust läge";
    }

    themeToggle.addEventListener("click", () => {
        body.classList.toggle("light-theme");
        const isLight = body.classList.contains("light-theme");
        localStorage.setItem("theme", isLight ? "light" : "dark");
        themeToggle.textContent = isLight ? "🌙 Mörkt läge" : "☀️ Ljust läge";
    });

    // ===== Smooth scroll-knappar (data-scroll-to) =====
    document.querySelectorAll("[data-scroll-to]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const target = btn.getAttribute("data-scroll-to");
            const el = document.querySelector(target);
            if (el) {
                el.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

    // ===== Till toppen-knapp =====
    const backToTopBtn = document.getElementById("backToTop");
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // ===== Modal för YouTube-video =====
    const videoModal = document.getElementById("videoModal");
    const openVideoModalBtn = document.getElementById("openVideoModal");
    const closeVideoModalBtn = document.getElementById("closeVideoModal");
    const videoFrame = document.getElementById("videoFrame");

    const YT_URL = "https://www.youtube.com/embed/9D1wzbV9YXk?autoplay=1";

    function openModal() {
        if (!videoModal) return;
        videoModal.classList.add("open");
        videoModal.setAttribute("aria-hidden", "false");
        videoFrame.src = YT_URL;
    }

    function closeModal() {
        if (!videoModal) return;
        videoModal.classList.remove("open");
        videoModal.setAttribute("aria-hidden", "true");
        videoFrame.src = ""; // stoppar videon
    }

    if (openVideoModalBtn) {
        openVideoModalBtn.addEventListener("click", openModal);
    }
    if (closeVideoModalBtn) {
        closeVideoModalBtn.addEventListener("click", closeModal);
    }

    if (videoModal) {
        videoModal.addEventListener("click", (e) => {
            if (e.target.hasAttribute("data-close-modal")) {
                closeModal();
            }
        });
    }

    // Stäng med Esc
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && videoModal && videoModal.classList.contains("open")) {
            closeModal();
        }
    });

    // ===== Fun facts =====
    const funFacts = [
        "Cristiano Ronaldo gjorde över 450 mål för Real Madrid på bara 438 matcher.",
        "Real Madrid har vunnit fler Champions League-titlar än någon annan klubb.",
        "Ronaldo är känd för att ofta stanna kvar efter träning för att träna extra.",
        "Mottot \"Hala Madrid\" hörs på arenor runt om i världen där fansen samlas.",
        "Ronaldo gjorde hattrick i El Clásico och blev hjälte mot Barcelona flera gånger.",
        "Santiago Bernabéu rymmer över 80 000 åskådare när det är fullsatt."
    ];

    const funFactText = document.getElementById("funFactText");
    const newFunFactBtn = document.getElementById("newFunFact");

    function showRandomFunFact() {
        if (!funFactText) return;
        const randomIndex = Math.floor(Math.random() * funFacts.length);
        funFactText.textContent = funFacts[randomIndex];
    }

    if (newFunFactBtn) {
        newFunFactBtn.addEventListener("click", showRandomFunFact);
    }

    // Visa direkt en första fun fact
    showRandomFunFact();

    // ===== Enkel "räknare" för statistik (animerade siffror) =====
    const statValues = document.querySelectorAll(".stat-value");
    let statsAnimated = false;

    function animateStats() {
        if (statsAnimated) return;
        statsAnimated = true;

        statValues.forEach((el) => {
            const target = parseInt(el.getAttribute("data-target") || "0", 10);
            let current = 0;
            const duration = 1400;
            const start = performance.now();

            function update(now) {
                const progress = Math.min((now - start) / duration, 1);
                current = Math.floor(target * progress);
                el.textContent = current.toLocaleString("sv-SE");
                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            }

            requestAnimationFrame(update);
        });
    }

    // Kör statistiken när sektionen syns (IntersectionObserver)
    const statsSection = document.querySelector(".section-stats");
    if ("IntersectionObserver" in window && statsSection) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animateStats();
                        observer.disconnect();
                    }
                });
            },
            { threshold: 0.3 }
        );
        observer.observe(statsSection);
    } else {
        // Om IntersectionObserver inte stöds: animera direkt
        animateStats();
    }
});
