

// KÖZÖS TECHCORE SUPABASE KAPCSOLAT
const supabaseClient = window.techcoreSupabase;

if (!supabaseClient) {
    console.error("A TechCore Supabase-kapcsolat nem található!");
}

// PC BUILDER BEJELENTKEZÉSI ÁLLAPOT
async function updateAuthStatus() {
    const status = document.getElementById("userStatus");

    if (!status || !supabaseClient) return;

    const { data: { user }, error } = await supabaseClient.auth.getUser();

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
        result.textContent = "✓ Minden alkatrész megfelel az alapellenőrzésnek!";
        result.style.color = "#22c55e";
    }
}
document.addEventListener("DOMContentLoaded", () => {
    calculateTotal();
    checkCompatibility();
});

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

        summary.textContent = select.selectedOptions[0].textContent;
    });
}

function saveBuild() {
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

    const build = {};

    componentIds.forEach(id => {
        build[id] = document.getElementById(id).value;
    });

    localStorage.setItem("techcoreBuild", JSON.stringify(build));

    document.getElementById("saveMessage").textContent =
        "✓ A konfiguráció sikeresen elmentve!";
    document.getElementById("saveMessage").style.color = "#22c55e";
}


function loadBuild() {
    const message = document.getElementById("saveMessage");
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

    const savedBuild = localStorage.getItem("techcoreBuild");

    if (!savedBuild) {
        message.textContent = "Nincs még mentett konfiguráció!";
        message.style.color = "#ef4444";
        return;
    }

    try {
        const build = JSON.parse(savedBuild);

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

        message.textContent = "✓ A konfiguráció sikeresen betöltve!";
        message.style.color = "#22c55e";

    } catch (error) {
        message.textContent =
            "Hiba történt a mentett konfiguráció betöltésekor!";
        message.style.color = "#ef4444";

        console.error("TechCore build loading error:", error);
    }
}
