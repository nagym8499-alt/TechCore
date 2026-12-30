// NYELV KEZELÉSE
function isEnglish() {
    return document.getElementById("languageButton")?.textContent.trim() === "HU";
}

function tcText(hungarian, english) {
    return isEnglish() ? english : hungarian;
}

// KÖZÖS TECHCORE SUPABASE KAPCSOLAT
const supabaseClient = window.techcoreSupabase;

if (!supabaseClient) {
    console.error("A TechCore Supabase-kapcsolat nem található!");
}

// PC BUILDER ALKATRÉSZAZONOSÍTÓK
const componentIds = [
    "cpuSelect",
    "gpuSelect",
    "ramSelect",
    "motherboardSelect",
    "ssdSelect",
    "psuSelect",
    "caseSelect",
    "coolerSelect"
];

// ÜZENET MEGJELENÍTÉSE
function showSaveMessage(message, color = "#22c55e") {
    const element = document.getElementById("saveMessage");

    if (!element) return;

    element.textContent = message;
    element.style.color = color;
}

// BEJELENTKEZÉSI ÁLLAPOT
async function updateAuthStatus() {
    const status = document.getElementById("userStatus");

    if (!status || !supabaseClient) return;

    const { data: { user }, error } =
        await supabaseClient.auth.getUser();

    if (error) {
        status.textContent = tcText(
            "Nem sikerült lekérni a fiók állapotát.",
            "Could not retrieve account status."
        );
        return;
    }

    status.textContent = user
        ? tcText("Bejelentkezve: ", "Logged in: ") + user.email
        : tcText("Nem vagy bejelentkezve.", "You are not logged in.");
}

if (supabaseClient) {
    supabaseClient.auth.onAuthStateChange(() => {
        updateAuthStatus();
    });
}

document.addEventListener("DOMContentLoaded", updateAuthStatus);

// ÁRAK KISZÁMÍTÁSA
function calculateTotal() {
    const cpuPrice = Number(document.getElementById("cpuSelect").value);
    const gpuPrice = Number(document.getElementById("gpuSelect").value);
    const ramPrice = Number(document.getElementById("ramSelect").value);
    const motherboardPrice = Number(document.getElementById("motherboardSelect").value);
    const ssdPrice = Number(document.getElementById("ssdSelect").value);
    const psuPrice = Number(document.getElementById("psuSelect").value);
    const casePrice = Number(document.getElementById("caseSelect").value);
    const coolerPrice = Number(document.getElementById("coolerSelect").value);

    const total = cpuPrice + gpuPrice + ramPrice +
        motherboardPrice + ssdPrice + psuPrice +
        casePrice + coolerPrice;

    document.getElementById("totalPrice").textContent =
        total.toLocaleString("hu-HU") + " €";

    updateBuildDetails();
}



// KOMPATIBILITÁS ELLENŐRZÉSE
function checkCompatibility() {
    const selectIds = [
        "cpuSelect",
        "gpuSelect",
        "ramSelect",
        "motherboardSelect",
        "ssdSelect",
        "psuSelect",
        "caseSelect",
        "coolerSelect"
    ];

    const result = document.getElementById("compatibilityResult");
    const errors = [];

    // Ellenőrizzük, hogy minden alkatrész ki van-e választva
    const allSelected = selectIds.every(id => {
        return document.getElementById(id).value !== "";
    });

    if (!allSelected) {
        result.textContent = tcText(
            "Válassz alkatrészeket az ellenőrzéshez!",
            "Choose components to check compatibility!"
        );

        result.style.color = "#f59e0b";
        return;
    }

    // Alkatrészek lekérése
    const cpu = document.getElementById("cpuSelect").selectedOptions[0];
    const motherboard = document.getElementById("motherboardSelect").selectedOptions[0];
    const ram = document.getElementById("ramSelect").selectedOptions[0];
    const gpu = document.getElementById("gpuSelect").selectedOptions[0];
    const psu = document.getElementById("psuSelect").selectedOptions[0];
    const pcCase = document.getElementById("caseSelect").selectedOptions[0];
    const cooler = document.getElementById("coolerSelect").selectedOptions[0];

    const compatibleSizes = {
        mATX: ["mATX", "Mini-ITX"],
        ATX: ["ATX", "mATX", "Mini-ITX"],
        EATX: ["EATX", "ATX", "mATX", "Mini-ITX"]
    };

    // Processzor és alaplap
    if (cpu.dataset.socket !== motherboard.dataset.socket) {
        errors.push(tcText(
            "Eltérő processzorfoglalat!",
            "CPU socket mismatch!"
        ));
    }

    // RAM és alaplap
    if (ram.dataset.ram !== motherboard.dataset.ram) {
        errors.push(tcText(
            "Nem megfelelő RAM-típus!",
            "Incompatible RAM type!"
        ));
    }
    // SSD és alaplap kompatibilitása
    const ssd = document.getElementById("ssdSelect").selectedOptions[0];

    const ssdType = ssd.dataset.type;

    if (ssdType === "SATA" && motherboard.dataset.sata !== "true") {
        errors.push(tcText(
            "Az alaplap nem támogatja a kiválasztott SATA SSD-t!",
            "The motherboard does not support the selected SATA SSD!"
        ));
    }

    if (ssdType === "NVMe" && motherboard.dataset.nvme !== "true") {
        errors.push(tcText(
            "Az alaplap nem támogatja a kiválasztott NVMe SSD-t!",
            "The motherboard does not support the selected NVMe SSD!"
        ));
    }
    // Tápegység
    if (Number(psu.dataset.watt) < Number(gpu.dataset.power)) {
        errors.push(tcText(
            "Nem megfelelő tápegység!",
            "Insufficient power supply!"
        ));
    }

    // Alaplap és ház
    const motherboardSize = motherboard.dataset.size;
    const caseSize = pcCase.dataset.size;

    if (!compatibleSizes[caseSize]?.includes(motherboardSize)) {
        errors.push(tcText(
            "Az alaplap nem fér bele a kiválasztott házba!",
            "The motherboard does not fit in the selected case!"
        ));
    }

    // Videókártya hossza
    if (Number(gpu.dataset.length) > Number(pcCase.dataset.gpuMax)) {
        errors.push(tcText(
            "A videókártya túl hosszú ehhez a házhoz!",
            "The graphics card is too long for this case!"
        ));
    }
    // Processzor és CPU-hűtő foglalatkompatibilitása
    const cpuSocket = cpu.dataset.socket;
    const coolerSockets = cooler.dataset.sockets.split(",");

    if (!coolerSockets.includes(cpuSocket)) {
        errors.push(tcText(
            "A CPU-hűtő nem kompatibilis a processzor foglalatával!",
            "The CPU cooler is not compatible with the processor socket!"
        ));
    }
    // CPU-hűtő magassága
    if (Number(cooler.dataset.height) > Number(pcCase.dataset.coolerMax)) {
        errors.push(tcText(
            "A CPU-hűtő túl magas ehhez a házhoz!",
            "The CPU cooler is too tall for this case!"
        ));
    }

    // Eredmény megjelenítése
    if (errors.length > 0) {
        result.textContent =
            tcText(
                "✕ Kompatibilitási problémák:\n",
                "✕ Compatibility Issues:\n"
            ) +
            errors.map(error => "• " + error).join("\n");

        result.style.color = "#ef4444";
    } else {
        result.textContent = tcText(
            "✓ Minden alkatrész megfelel az alapellenőrzésnek!",
            "✓ All components pass the basic compatibility check!"
        );

        result.style.color = "#22c55e";
    }
}


// OLDAL BETÖLTÉSE
document.addEventListener("DOMContentLoaded", () => {
    calculateTotal();
    checkCompatibility();
});

// KONFIGURÁCIÓ RÉSZLETEI
function updateBuildDetails() {
    const components = [
        ["cpuSelect", "summaryCPU"],
        ["gpuSelect", "summaryGPU"],
        ["ramSelect", "summaryRAM"],
        ["motherboardSelect", "summaryMotherboard"],
        ["ssdSelect", "summarySSD"],
        ["psuSelect", "summaryPSU"],
        ["caseSelect", "summaryCase"],
        ["coolerSelect", "summaryCooler"]
    ];

    components.forEach(([selectId, summaryId]) => {
        const select = document.getElementById(selectId);
        const summary = document.getElementById(summaryId);

        if (!select || !summary || !select.selectedOptions[0]) {
            return;
        }

        summary.textContent = select.selectedOptions[0].textContent;
    });
}

// AKTUÁLIS KONFIGURÁCIÓ ÖSSZEGYŰJTÉSE
function getCurrentBuild() {
    const build = {};

    componentIds.forEach(id => {
        const select = document.getElementById(id);

        if (select && select.selectedOptions[0]) {
            build[id] = select.selectedOptions[0].dataset.id;
        }
    });

    return build;
}

// KONFIGURÁCIÓ BETÖLTÉSE A VÁLASZTÓKBA
function applyBuild(build) {
    componentIds.forEach(id => {
        const select = document.getElementById(id);

        if (!select || !Object.hasOwn(build, id)) {
            return;
        }

        const savedId = String(build[id]);

        const matchingOption = Array.from(select.options).find(
            option => option.dataset.id === savedId
        );

        if (matchingOption) {
            select.value = matchingOption.value;
        }
    });

    calculateTotal();
    checkCompatibility();
}


// KONFIGURÁCIÓ MENTÉSE
async function saveBuild() {

    // Ellenőrizzük, hogy minden alkatrész ki van-e választva
    const allSelected = componentIds.every(id => {
        return document.getElementById(id).value !== "";
    });

    if (!allSelected) {
        showSaveMessage(
            tcText(
                "Válassz ki minden alkatrészt a mentéshez!",
                "Select all components before saving!"
            ),
            "#f59e0b"
        );
        return;
    }

    const build = getCurrentBuild();

    // Helyi mentés
    localStorage.setItem("techcoreBuild", JSON.stringify(build));

    if (!supabaseClient) {
        showSaveMessage(
            tcText(
                "✓ Helyben elmentve! A felhőmentés nem érhető el.",
                "✓ Saved locally! Cloud saving is unavailable."
            ),
            "#22c55e"
        );
        return;
    }

    try {
        const { data: { user }, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError) {
            throw userError;
        }

        if (!user) {
            showSaveMessage(
                tcText(
                    "✓ Helyben elmentve! Jelentkezz be a felhőmentéshez.",
                    "✓ Saved locally! Log in to save to the cloud."
                ),
                "#f59e0b"
            );
            return;
        }

        // Felhőmentés
        const { error } = await supabaseClient
            .from("pc_builds")
            .insert({
                user_id: user.id,
                build_name: tcText(
                    "Saját PC konfiguráció",
                    "My PC Build"
                ),
                build_data: build
            });

        if (error) {
            throw error;
        }

        showSaveMessage(
            tcText(
                "✓ Sikeresen elmentve a TechCore-fiókodba!",
                "✓ Successfully saved to your TechCore account!"
            ),
            "#22c55e"
        );

    } catch (error) {
        console.error("TechCore cloud save error:", error);

        showSaveMessage(
            tcText(
                "Helyben elmentve, de a felhőmentés nem sikerült.",
                "Saved locally, but cloud saving failed."
            ),
            "#f59e0b"
        );
    }
}


// KONFIGURÁCIÓ BETÖLTÉSE
async function loadBuild() {
    if (!supabaseClient) {
        loadLocalBuild();
        return;
    }

    try {
        const { data: { user }, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError) {
            throw userError;
        }

        if (!user) {
            loadLocalBuild();
            return;
        }

        // Legutóbbi felhőmentés lekérése
        const { data, error } = await supabaseClient
            .from("pc_builds")
            .select("build_data")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false })
            .limit(1)
            .maybeSingle();

        if (error) {
            throw error;
        }

        if (!data) {
            loadLocalBuild();
            return;
        }

        applyBuild(data.build_data);

        showSaveMessage(
            tcText(
                "✓ A felhőből sikeresen betöltötted a konfigurációdat!",
                "✓ Your configuration was successfully loaded from the cloud!"
            ),
            "#22c55e"
        );

    } catch (error) {
        console.error("TechCore cloud loading error:", error);

        showSaveMessage(
            tcText(
                "A felhőbetöltés nem sikerült. Helyi mentés keresése...",
                "Cloud loading failed. Looking for a local save..."
            ),
            "#f59e0b"
        );

        loadLocalBuild();
    }
}

// HELYI KONFIGURÁCIÓ BETÖLTÉSE
function loadLocalBuild() {
    const savedBuild = localStorage.getItem("techcoreBuild");

    if (!savedBuild) {
        showSaveMessage(
            tcText(
                "Nincs még mentett konfiguráció!",
                "There is no saved configuration yet!"
            ),
            "#ef4444"
        );
        return;
    }

    try {
        const build = JSON.parse(savedBuild);

        applyBuild(build);

        showSaveMessage(
            tcText(
                "✓ A helyi konfiguráció sikeresen betöltve!",
                "✓ Local configuration loaded successfully!"
            ),
            "#22c55e"
        );

    } catch (error) {
        console.error("TechCore local loading error:", error);

        showSaveMessage(
            tcText(
                "Hiba történt a mentett konfiguráció betöltésekor!",
                "An error occurred while loading the saved configuration!"
            ),
            "#ef4444"
        );
    }
}


// KONFIGURÁCIÓ TÖRLÉSE
async function deleteBuild() {

    const confirmed = confirm(
        tcText(
            "Biztosan törölni szeretnéd a mentett konfigurációdat?",
            "Are you sure you want to delete your saved configuration?"
        )
    );

    if (!confirmed) return;

    // Helyi mentés törlése
    localStorage.removeItem("techcoreBuild");

    // Alkatrészek visszaállítása
    componentIds.forEach(id => {
        const select = document.getElementById(id);

        if (select) {
            select.selectedIndex = 0;
        }
    });

    calculateTotal();
    checkCompatibility();

    // Felhőmentés kezelése
    if (!supabaseClient) {
        showSaveMessage(
            tcText(
                "✓ A helyi konfiguráció sikeresen törölve!",
                "✓ Local configuration successfully deleted!"
            ),
            "#22c55e"
        );
        return;
    }

    try {
        const { data: { user }, error: userError } =
            await supabaseClient.auth.getUser();

        if (userError) {
            throw userError;
        }

        // Ha nincs bejelentkezve, csak a helyi mentést töröljük
        if (!user) {
            showSaveMessage(
                tcText(
                    "✓ A helyi konfiguráció törölve! A felhőmentéshez jelentkezz be.",
                    "✓ Local configuration deleted! Log in to manage cloud saves."
                ),
                "#f59e0b"
            );
            return;
        }

        // Bejelentkezett felhasználó összes mentésének törlése
        const { error } = await supabaseClient
            .from("pc_builds")
            .delete()
            .eq("user_id", user.id);

        if (error) {
            throw error;
        }

        showSaveMessage(
            tcText(
                "✓ A helyi és felhőkonfiguráció sikeresen törölve!",
                "✓ Local and cloud configurations successfully deleted!"
            ),
            "#22c55e"
        );

    } catch (error) {
        console.error("TechCore delete error:", error);

        showSaveMessage(
            tcText(
                "A helyi konfiguráció törölve, de a felhőmentés törlése nem sikerült.",
                "Local configuration deleted, but cloud deletion failed."
            ),
            "#f59e0b"
        );
    }
}
