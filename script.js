
const languageButton = document.getElementById("languageButton");

let currentLanguage = "hu";

// NYELVVÁLTÁS

function applyLanguage(language) {
    currentLanguage = language;

    document.documentElement.lang = language;
    // SEO cím és leírás nyelvének frissítése
    const pageTitle = document.getElementById("page-title");
    const pageDescription = document.getElementById("page-description");

    const isComparisonPage = window.location.pathname.endsWith("comparison.html");
    const isRtxPage = window.location.pathname.endsWith("rtx5070.html");
    const isSsdPage = window.location.pathname.endsWith("ssd-guide.html");
    const isPcBuildPage = window.location.pathname.endsWith("pc-epites.html");
    const isPcBuilderPage = window.location.pathname.endsWith("pc-builder.html");
    const isRyzenPage = window.location.pathname.endsWith("ryzen-vs-intel.html");
    const isContactPage = window.location.pathname.endsWith("contact.html");
    const isVramPage = window.location.pathname.includes("vram-guide.html");
    if (pageTitle) {
        if (isVramPage) {
        pageTitle.textContent = language === "hu"
            ? "Mennyi VRAM kell a játékokhoz? – TechCore"
            : "How Much VRAM Do You Need for Gaming? – TechCore";
        } else
        if (isContactPage) {
        pageTitle.textContent = language === "hu"
            ? "Kapcsolat | TechCore"
            : "Contact | TechCore";
        } else
        if (isRyzenPage) {
        pageTitle.textContent = language === "hu"
            ? "AMD Ryzen vs Intel Core – Melyik processzor jobb? | TechCore"
            : "AMD Ryzen vs Intel Core – Which Processor Is Better? | TechCore";
        } else
        if (isPcBuilderPage) {
        pageTitle.textContent = language === "hu"
            ? "PC Builder – TechCore"
            : "PC Builder – Build Your Own PC | TechCore";
        } else
        if (isPcBuildPage) {
            pageTitle.textContent = language === "hu"
                ? "PC építési útmutató – TechCore"
                : "PC Building Guide – TechCore";
        } else if (isSsdPage) {
            pageTitle.textContent = language === "hu"
                ? "Milyen SSD-t válassz 2026-ban? | TechCore"
                : "Which SSD Should You Choose in 2026? | TechCore";
        } else if (isRtxPage) {
                   pageDescription.content = language === "hu"
                        ? "NVIDIA GeForce RTX 5070 bemutató: 12 GB GDDR7 memória, Blackwell architektúra, DLSS 4 és ray tracing. Ismerd meg a videókártya főbb tulajdonságait a TechCore-on!"
                        : "NVIDIA GeForce RTX 5070 overview: 12 GB GDDR7 memory, Blackwell architecture, DLSS 4 and ray tracing. Discover the graphics card's key features with TechCore!";
}
            
        } else if (isComparisonPage) {
            pageTitle.textContent = language === "hu"
                ? "GPU összehasonlító – Videókártyák és FPS tesztek | TechCore"
                : "GPU Comparison – Graphics Cards and FPS Tests | TechCore";
        } else {
            pageTitle.textContent = language === "hu"
                ? "TechCore – PC hardverek, videókártyák és processzorok"
                : "TechCore – PC Hardware, Graphics Cards and Processors";
        }
    }

    if (pageDescription) {
        if (isVramPage) {
        pageDescription.content = language === "hu"
            ? "Mennyi VRAM kell a játékokhoz? Ismerd meg a 8 GB, 12 GB és 16 GB videómemória közötti különbségeket, a modern játékok igényeit és a 2027-es ajánlásokat!"
            : "How much VRAM do you need for gaming? Discover the differences between 8 GB, 12 GB and 16 GB graphics memory, modern game requirements and our 2027 recommendations.";
        } else
        if (isContactPage) {
        pageDescription.content = language === "hu"
            ? "Lépj kapcsolatba a TechCore csapatával! Küldd el kérdésedet vagy észrevételedet."
            : "Get in touch with the TechCore team! Send us your questions, feedback or suggestions.";
        } else
        if (isRyzenPage) {
        pageDescription.content = language === "hu"
            ? "AMD Ryzen vagy Intel Core? Hasonlítsd össze a processzorok teljesítményét, specifikációit, játékbeli képességeit és különbségeit a TechCore részletes elemzésében!"
            : "AMD Ryzen or Intel Core? Compare processor performance, specifications, gaming capabilities and key differences in TechCore's detailed guide.";
        } else
        if (isPcBuilderPage) {
        pageDescription.content = language === "hu"
            ? "Állítsd össze saját számítógépedet a TechCore PC Builder eszközével! Válassz processzort, videókártyát, memóriát, SSD-t és más alkatrészeket, majd ellenőrizd a konfigurációd kompatibilitását."
            : "Build your own PC with the TechCore PC Builder! Choose a processor, graphics card, memory, SSD and other components, then check your configuration for compatibility.";
        } else
        if (isPcBuildPage) {
            pageDescription.content = language === "hu"
                ? "Tanulj meg saját számítógépet építeni lépésről lépésre! Ismerd meg a processzor, videókártya, memória, SSD és alaplap kiválasztását, valamint a PC összeszerelésének alapjait a TechCore útmutatójával."
                : "Learn how to build your own PC step by step! Discover how to choose a processor, graphics card, memory, SSD and motherboard, and explore the basics of PC assembly with TechCore.";
        } else if (isSsdPage) {
            pageDescription.content = language === "hu"
                ? "Milyen SSD-t válassz 2026-ban? Ismerd meg a SATA, NVMe, PCIe 3.0, 4.0 és 5.0 SSD-k közötti különbségeket, a tárhelyméreteket és a vásárlási szempontokat!"
                : "Which SSD should you choose in 2026? Learn the differences between SATA, NVMe, PCIe 3.0, 4.0 and 5.0 SSDs, storage capacities and key buying considerations!";
        } else  if (isRtxPage) {
                   pageDescription.content = language === "hu"
                        ? "NVIDIA GeForce RTX 5070 bemutató: 12 GB GDDR7 memória, Blackwell architektúra, DLSS 4 és ray tracing. Ismerd meg a videókártya főbb tulajdonságait a TechCore-on!"
                        : "NVIDIA GeForce RTX 5070 overview: 12 GB GDDR7 memory, Blackwell architecture, DLSS 4 and ray tracing. Discover the graphics card's key features with TechCore!";
                }
           
            pageDescription.content = language === "hu"
                ? "Hasonlítsd össze az NVIDIA, AMD Radeon és Intel Arc videókártyákat! Nézd meg a specifikációkat, teljesítményt és játékbeli FPS-becsléseket a TechCore-on."
                : "Compare NVIDIA, AMD Radeon and Intel Arc graphics cards! Explore specifications, performance and estimated in-game FPS results with TechCore.";
        } else {
            pageDescription.content = language === "hu"
                ? "PC hardver tesztek és útmutatók egy helyen! Hasonlítsd össze a videókártyákat, ismerd meg az AMD Ryzen és Intel processzorokat, és építsd meg saját PC-det a TechCore segítségével."
                : "PC hardware reviews and guides in one place! Compare graphics cards, explore AMD Ryzen and Intel processors, and build your own PC with TechCore.";
        }
    }
    // Open Graph és Twitter/X metaadatok frissítése
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const ogLocale = document.querySelector('meta[property="og:locale"]');

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');

    if (pageTitle) {
        if (ogTitle) ogTitle.content = pageTitle.textContent;
        if (twitterTitle) twitterTitle.content = pageTitle.textContent;
    }

    if (pageDescription) {
        if (ogDescription) ogDescription.content = pageDescription.content;
        if (twitterDescription) twitterDescription.content = pageDescription.content;
    }

    if (ogLocale) {
        ogLocale.content = language === "hu" ? "hu_HU" : "en_US";
    }
    // Szövegek fordítása
    document.querySelectorAll("[data-hu][data-en]").forEach(element => {
        element.textContent = element.dataset[language];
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

    // VRAM kép nyelvének váltása
    const vramBanner = document.getElementById("vramBanner");

    if (vramBanner) {
        vramBanner.src = language === "hu"
            ? "vram-banner.webp"
            : "vram-banner-en.png";

        vramBanner.alt = language === "hu"
            ? "Mennyi VRAM kell a játékokhoz?"
            : "How much VRAM do you need for gaming?";
    }
        // PC Builder kompatibilitási üzenetek frissítése
    if (typeof checkCompatibility === "function") {
        checkCompatibility();
    }
    // PC Building Checklist számlálójának frissítése
    if (typeof updateChecklistProgress === "function") {
        updateChecklistProgress();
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

// TECHCORE – SAJÁT HAMAROSAN ÉRKEZIK POPUP

const comingSoonModal = document.createElement("div");

comingSoonModal.className = "coming-soon-modal";
comingSoonModal.innerHTML = `
    <div class="coming-soon-content" role="dialog"
         aria-modal="true" aria-labelledby="comingSoonTitle">

        <button class="coming-soon-close"
                type="button"
                aria-label="Close">×</button>

        <div class="coming-soon-icon">🚀</div>

        <h2 id="comingSoonTitle"></h2>

        <p id="comingSoonMessage"></p>

        <button class="coming-soon-button" type="button"></button>
    </div>
`;

document.body.appendChild(comingSoonModal);

const closeComingSoon = () => {
    comingSoonModal.classList.remove("active");
};

function showComingSoon() {
    const title = document.getElementById("comingSoonTitle");
    const message = document.getElementById("comingSoonMessage");
    const button = comingSoonModal.querySelector(".coming-soon-button");

    const isEnglish = currentLanguage === "en";

    title.textContent = isEnglish
        ? "Coming Soon!"
        : "Hamarosan érkezik!";

    message.textContent = isEnglish
        ? "We are working on this category. New hardware articles will arrive soon!"
        : "Már dolgozunk ezen a kategórián. Hamarosan új hardveres cikkekkel érkezünk!";

    button.textContent = isEnglish ? "Got it!" : "Rendben!";

    comingSoonModal.classList.add("active");
}

comingSoonModal.querySelectorAll(
    ".coming-soon-close, .coming-soon-button"
).forEach(button => {
    button.addEventListener("click", closeComingSoon);
});

comingSoonModal.addEventListener("click", event => {
    if (event.target === comingSoonModal) {
        closeComingSoon();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeComingSoon();
    }
});

document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", event => {

        if (card.dataset.comingSoon === "true") {
            event.preventDefault();
            showComingSoon();
            return;
        }

        const category = card.dataset.categoryFilter;

        const filterButton = document.querySelector(
            `.filter-button[data-filter="${category}"]`
        );

        if (filterButton) {
            filterButton.click();
        }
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
            isOpen
                ? (currentLanguage === "hu" ? "Menü bezárása" : "Close menu")
                : (currentLanguage === "hu" ? "Menü megnyitása" : "Open menu")
        );
    });

    mainNavigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {

            mainNavigation.classList.remove("is-open");
            mobileMenuButton.textContent = "☰";

            mobileMenuButton.setAttribute("aria-expanded", "false");

            mobileMenuButton.setAttribute(
                "aria-label",
                currentLanguage === "hu" ? "Menü megnyitása" : "Open menu"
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


// PC BUILDING CHECKLIST

const checklistItems = document.querySelectorAll(
    '#build-checklist .checklist-item input'
);

const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');

const checklistStorageKey = 'techcore-pc-checklist';

function saveChecklist() {
    const checkedItems = Array.from(checklistItems).map(item => item.checked);

    localStorage.setItem(
        checklistStorageKey,
        JSON.stringify(checkedItems)
    );
}

function loadChecklist() {
    const savedItems = JSON.parse(
        localStorage.getItem(checklistStorageKey) || '[]'
    );

    checklistItems.forEach((item, index) => {
        item.checked = savedItems[index] === true;
    });
}

function updateChecklistProgress() {
    const completed = document.querySelectorAll(
        '#build-checklist .checklist-item input:checked'
    ).length;

    const total = checklistItems.length;
    const percentage = total === 0 ? 0 : (completed / total) * 100;

    if (progressBar) {
        progressBar.style.width = percentage + '%';
    }

    if (progressText) {
        const isEnglish = document.documentElement.lang === 'en';

        progressText.textContent = isEnglish
            ? `${completed} / ${total} completed`
            : `${completed} / ${total} kész`;
    }

    saveChecklist();
}

loadChecklist();
updateChecklistProgress();

checklistItems.forEach(item => {
    item.addEventListener('change', updateChecklistProgress);
});

/* GPU INFORMATION MODAL */

const gpuModal = document.getElementById('gpuModal');
const gpuOpenButton = document.getElementById('gpuMoreButton');
const gpuCloseButton = document.getElementById('closeGpuModal');

if (gpuModal && gpuOpenButton && gpuCloseButton) {

    gpuOpenButton.addEventListener('click', () => {
        gpuModal.hidden = false;
    });

    gpuCloseButton.addEventListener('click', () => {
        gpuModal.hidden = true;
    });

    gpuModal.addEventListener('click', (event) => {
        if (event.target === gpuModal) {
            gpuModal.hidden = true;
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            gpuModal.hidden = true;
        }
    });
}

/* CPU INFORMATION MODAL */

const cpuModal = document.getElementById('cpuModal');
const cpuOpenButton = document.getElementById('cpuMoreButton');
const cpuCloseButton = document.getElementById('closeCpuModal');

if (cpuModal && cpuOpenButton && cpuCloseButton) {

    cpuOpenButton.addEventListener('click', () => {
        cpuModal.hidden = false;
    });

    cpuCloseButton.addEventListener('click', () => {
        cpuModal.hidden = true;
    });

    cpuModal.addEventListener('click', (event) => {
        if (event.target === cpuModal) {
            cpuModal.hidden = true;
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            cpuModal.hidden = true;
        }
    });
}

/* RAM INFORMATION MODAL */

const ramModal = document.getElementById('ramModal');
const ramOpenButton = document.getElementById('ramMoreButton');
const ramCloseButton = document.getElementById('closeRamModal');

if (ramModal && ramOpenButton && ramCloseButton) {

    ramOpenButton.addEventListener('click', () => {
        ramModal.hidden = false;
    });

    ramCloseButton.addEventListener('click', () => {
        ramModal.hidden = true;
    });

    ramModal.addEventListener('click', (event) => {
        if (event.target === ramModal) {
            ramModal.hidden = true;
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            ramModal.hidden = true;
        }
    });
}

/* SSD INFORMATION MODAL */

const ssdModal = document.getElementById('ssdModal');
const ssdOpenButton = document.getElementById('ssdMoreButton');
const ssdCloseButton = document.getElementById('closeSsdModal');

if (ssdModal && ssdOpenButton && ssdCloseButton) {

    ssdOpenButton.addEventListener('click', () => {
        ssdModal.hidden = false;
    });

    ssdCloseButton.addEventListener('click', () => {
        ssdModal.hidden = true;
    });

    ssdModal.addEventListener('click', (event) => {
        if (event.target === ssdModal) {
            ssdModal.hidden = true;
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            ssdModal.hidden = true;
        }
    });
}

/* MOTHERBOARD INFORMATION MODAL */

const motherboardModal = document.getElementById('motherboardModal');
const motherboardOpenButton = document.getElementById('motherboardMoreButton');
const motherboardCloseButton = document.getElementById('closeMotherboardModal');

if (motherboardModal && motherboardOpenButton && motherboardCloseButton) {

    motherboardOpenButton.addEventListener('click', () => {
        motherboardModal.hidden = false;
    });

    motherboardCloseButton.addEventListener('click', () => {
        motherboardModal.hidden = true;
    });

    motherboardModal.addEventListener('click', (event) => {
        if (event.target === motherboardModal) {
            motherboardModal.hidden = true;
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            motherboardModal.hidden = true;
        }
    });
}

/* PSU INFORMATION MODAL */

const psuModal = document.getElementById('psuModal');
const psuOpenButton = document.getElementById('psuMoreButton');
const psuCloseButton = document.getElementById('closePsuModal');

if (psuModal && psuOpenButton && psuCloseButton) {
    psuOpenButton.addEventListener('click', () => {
        psuModal.hidden = false;
    });

    psuCloseButton.addEventListener('click', () => {
        psuModal.hidden = true;
    });

    psuModal.addEventListener('click', (event) => {
        if (event.target === psuModal) {
            psuModal.hidden = true;
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            psuModal.hidden = true;
        }
    });
}

/* PC CASE INFORMATION MODAL */

const caseModal = document.getElementById('caseModal');
const caseOpenButton = document.getElementById('caseMoreButton');
const caseCloseButton = document.getElementById('closeCaseModal');

if (caseModal && caseOpenButton && caseCloseButton) {
    caseOpenButton.addEventListener('click', () => {
        caseModal.hidden = false;
    });

    caseCloseButton.addEventListener('click', () => {
        caseModal.hidden = true;
    });

    caseModal.addEventListener('click', (event) => {
        if (event.target === caseModal) {
            caseModal.hidden = true;
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            caseModal.hidden = true;
        }
    });
}

/* CPU COOLER INFORMATION MODAL */

const coolerModal = document.getElementById('coolerModal');
const coolerOpenButton = document.getElementById('coolerMoreButton');
const coolerCloseButton = document.getElementById('closeCoolerModal');

if (coolerModal && coolerOpenButton && coolerCloseButton) {
    coolerOpenButton.addEventListener('click', () => {
        coolerModal.hidden = false;
    });

    coolerCloseButton.addEventListener('click', () => {
        coolerModal.hidden = true;
    });

    coolerModal.addEventListener('click', (event) => {
        if (event.target === coolerModal) {
            coolerModal.hidden = true;
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            coolerModal.hidden = true;
        }
    });
}

/* TECHCORE PC BUILD PLANNER */

const cpuSelect = document.getElementById('cpuSelect');
const builderTotal = document.getElementById('builderTotal');

function updateBuilderTotal() {
    if (!builderTotal) return;

    let total = 0;

    if (cpuSelect && cpuSelect.value !== '') {
        total += Number(cpuSelect.value);
    }

    builderTotal.textContent = total.toLocaleString('hu-HU') + ' €';
}

if (cpuSelect && builderTotal) {
    cpuSelect.addEventListener('change', updateBuilderTotal);
    updateBuilderTotal();
}
