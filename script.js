
const languageButton = document.getElementById("languageButton");

let currentLanguage = "hu";

// NYELVVÁLTÁS
function applyLanguage(language) {
    currentLanguage = language;

    document.documentElement.lang = language;

    // Szövegek fordítása
    document.querySelectorAll("[data-hu][data-en]").forEach(element => {
        element.innerHTML = element.dataset[language];
    });

    // Keresőmezők placeholder szövege
    document.querySelectorAll("[data-placeholder-hu][data-placeholder-en]").forEach(element => {
        element.placeholder = language === "hu"
    ? element.dataset.placeholderHu
    : element.dataset.placeholderEn;
    });

    // Akadálymentes címkék fordítása
    document.querySelectorAll("[data-aria-hu][data-aria-en]").forEach(element => {
        element.setAttribute(
        "aria-label",
        language === "hu"
        ? element.dataset.ariaHu
        : element.dataset.ariaEn
     );
    });

    // Nyelvváltó gomb
    if (languageButton) {
        languageButton.textContent = language === "hu" ? "EN" : "HU";
    }
}

if (languageButton) {
    languageButton.addEventListener("click", () => {
        const newLanguage = currentLanguage === "hu" ? "en" : "hu";
        applyLanguage(newLanguage);
    });
}

// CIKKEK ÉS KERESÉS
const articleSearch = document.getElementById("articleSearch");
const filterButtons = document.querySelectorAll(".filter-button");
const articleGrid = document.querySelector(".article-grid");

let articleCards = Array.from(
    document.querySelectorAll(".article-card")
);

let activeFilter = "all";

function filterArticles() {
    const searchText = articleSearch
        ? articleSearch.value.toLowerCase().trim()
        : "";

    articleCards.forEach(article => {
        const articleText = article.textContent.toLowerCase();

        const categoryElement = article.querySelector("span");
        const category = categoryElement
            ? categoryElement.textContent.toLowerCase().trim()
            : "";

        const matchesSearch = articleText.includes(searchText);
        const matchesCategory =
            activeFilter === "all" || category === activeFilter;

        article.classList.toggle(
            "hidden",
            !(matchesSearch && matchesCategory)
        );
    });
}

if (articleSearch) {
    articleSearch.addEventListener("input", filterArticles);
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;

        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        filterArticles();
    });
});

// CIKKEK RENDEZÉSE
const articleSort = document.getElementById("articleSort");

if (articleSort && articleGrid) {
    articleSort.addEventListener("change", () => {
        const sortedArticles = [...articleCards];

        sortedArticles.sort((a, b) => {
            const dateA = new Date(a.dataset.date);
            const dateB = new Date(b.dataset.date);

            if (articleSort.value === "newest") {
                return dateB - dateA;
            }

            return dateA - dateB;
        });

        sortedArticles.forEach(article => {
            articleGrid.appendChild(article);
        });

        articleCards = sortedArticles;

        filterArticles();
    });
}

// KEZDETI NYELV
applyLanguage("hu");

// MOBIL HAMBURGER MENÜ
const mobileMenuButton = document.getElementById("mobileMenuButton");
const mainNavigation = document.getElementById("mainNavigation");

if (mobileMenuButton && mainNavigation) {

    mobileMenuButton.addEventListener("click", () => {

        const isOpen = mainNavigation.classList.toggle("is-open");

        mobileMenuButton.textContent = isOpen ? "×" : "☰";

        mobileMenuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        mobileMenuButton.setAttribute(
            "aria-label",
            isOpen ? "Menü bezárása" : "Menü megnyitása"
        );
    });

    mainNavigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNavigation.classList.remove("is-open");
            mobileMenuButton.textContent = "☰";
            mobileMenuButton.setAttribute("aria-expanded", "false");
            mobileMenuButton.setAttribute(
                "aria-label",
                "Menü megnyitása"
            );
        });
    });
}

// TECHCORE KAPCSOLATFELVÉTEL - AJAX ÜZENETKÜLDÉS

const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");

if (contactForm && contactStatus) {
    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.disabled = true;
        submitButton.textContent =
            currentLanguage === "hu"
                ? "Küldés folyamatban..."
                : "Sending...";

        contactStatus.textContent = "";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                contactStatus.textContent =
                    currentLanguage === "hu"
                        ? "✓ Üzeneted sikeresen elküldve! Hamarosan válaszolunk."
                        : "✓ Your message was sent successfully! We will reply soon.";

                contactStatus.style.color = "#36d399";

                contactForm.reset();
            } else {
                throw new Error("Sending failed");
            }

        } catch (error) {
            contactStatus.textContent =
                currentLanguage === "hu"
                    ? "Hiba történt az üzenet küldésekor. Kérjük, próbáld újra!"
                    : "There was an error sending your message. Please try again!";

            contactStatus.style.color = "#ff6b6b";
        }

        submitButton.disabled = false;
        submitButton.textContent =
            currentLanguage === "hu"
                ? "Üzenet elküldése"
                : "Send message";
    });
}
