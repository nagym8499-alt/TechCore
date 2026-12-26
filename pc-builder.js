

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
        status.textContent = "Nem sikerült lekérni a fiók állapotát.";
        return;
    }

    status.textContent = user
        ? "Bejelentkezve: " + user.email
        : "Nem vagy bejelentkezve.";
}

if (supabaseClient) {
    supabaseClient.auth.onAuthStateChange(() => {
        updateAuthStatus();
    });
}

document.addEventListener("DOMContentLoaded", updateAuthStatus);


// ÁRAK KISZÁMÍTÁSA
function calculateTotal() {
        console.log("PC Builder mezők ellenőrzése:");

    componentIds.forEach(id => {
        console.log(id, document.getElementById(id));
    });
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
    const cpu = document.getElementById("cpuSelect").selectedOptions[0];
    const motherboard = document.getElementById("motherboardSelect").selectedOptions[0];
    const ram = document.getElementById("ramSelect").selectedOptions[0];
    const gpu = document.getElementById("gpuSelect").selectedOptions[0];
    const psu = document.getElementById("psuSelect").selectedOptions[0];
    const pcCase = document.getElementById("caseSelect").selectedOptions[0];
    const cooler = document.getElementById("coolerSelect").selectedOptions[0];

    const result = document.getElementById("compatibilityResult");

    const errors = [];

    const compatibleSizes = {
        mATX: ["mATX", "Mini-ITX"],
        ATX: ["ATX", "mATX", "Mini-ITX"],
        EATX: ["EATX", "ATX", "mATX", "Mini-ITX"]
    };

    // Processzor és alaplap
    if (cpu.dataset.socket !== motherboard.dataset.socket) {
        errors.push("Eltérő processzorfoglalat!");
    }

    // RAM és alaplap
    if (ram.dataset.ram !== motherboard.dataset.ram) {
        errors.push("Nem megfelelő RAM-típus!");
    }

    // Tápegység
    if (Number(psu.dataset.watt) < Number(gpu.dataset.power)) {
        errors.push("Nem megfelelő tápegység!");
    }

    // Alaplap és ház
    const motherboardSize = motherboard.dataset.size;
    const caseSize = pcCase.dataset.size;

    if (!compatibleSizes[caseSize]?.includes(motherboardSize)) {
        errors.push("Az alaplap nem fér bele a kiválasztott házba!");
    }

    // Videókártya hossza
    if (Number(gpu.dataset.length) > Number(pcCase.dataset.gpuMax)) {
        errors.push("A videókártya túl hosszú ehhez a házhoz!");
    }

    // CPU-hűtő magassága
    if (Number(cooler.dataset.height) > Number(pcCase.dataset.coolerMax)) {
        errors.push("A CPU-hűtő túl magas ehhez a házhoz!");
    }

    if (errors.length > 0) {
        result.textContent = "✕ Kompatibilitási problémák:\n" +
            errors.map(error => "• " + error).join("\n");

        result.style.color = "#ef4444";
    } else {
        result.textContent =
            "✓ Minden alkatrész megfelel az alapellenőrzésnek!";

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

        if (select) {
            build[id] = select.value;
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

        const savedValue = String(build[id]);

        const validOption = Array.from(select.options).some(
            option => option.value === savedValue
        );

        if (validOption) {
            select.value = savedValue;
        }
    });

    calculateTotal();
    checkCompatibility();
}


// KONFIGURÁCIÓ MENTÉSE
async function saveBuild() {
    const build = getCurrentBuild();

    // Helyi mentés
    localStorage.setItem("techcoreBuild", JSON.stringify(build));

    // Bejelentkezés nélküli mentés
    if (!supabaseClient) {
        showSaveMessage(
            "✓ Helyben elmentve! A felhőmentés nem érhető el.",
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

        // Ha nincs bejelentkezve, csak helyben mentünk
        if (!user) {
            showSaveMessage(
                "✓ Helyben elmentve! Jelentkezz be a felhőmentéshez.",
                "#f59e0b"
            );
            return;
        }

        // Felhőmentés
        const { error } = await supabaseClient
            .from("pc_builds")
            .insert({
                user_id: user.id,
                build_name: "Saját PC konfiguráció",
                build_data: build
            });

        if (error) {
            throw error;
        }

        showSaveMessage(
            "✓ Sikeresen elmentve a TechCore-fiókodba!",
            "#22c55e"
        );

    } catch (error) {
        console.error("TechCore cloud save error:", error);

        showSaveMessage(
            "Helyben elmentve, de a felhőmentés nem sikerült.",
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

        // Ha nincs bejelentkezve, helyi mentés betöltése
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
            "✓ A felhőből sikeresen betöltötted a konfigurációdat!",
            "#22c55e"
        );

    } catch (error) {
        console.error("TechCore cloud loading error:", error);

        showSaveMessage(
            "A felhőbetöltés nem sikerült. Helyi mentés keresése...",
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
            "Nincs még mentett konfiguráció!",
            "#ef4444"
        );
        return;
    }

    try {
        const build = JSON.parse(savedBuild);

        applyBuild(build);

        showSaveMessage(
            "✓ A helyi konfiguráció sikeresen betöltve!",
            "#22c55e"
        );

    } catch (error) {
        console.error("TechCore local loading error:", error);

        showSaveMessage(
            "Hiba történt a mentett konfiguráció betöltésekor!",
            "#ef4444"
        );
    }
}
