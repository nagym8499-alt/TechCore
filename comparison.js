
function t(hu, en) {
    return document.documentElement.lang === "en" ? en : hu;
}


const gpus = [
    // NVIDIA RTX 50 SERIES
    { name: "NVIDIA GeForce RTX 5060", manufacturer: "NVIDIA", memory: "8 GB GDDR7", memoryBus: "128-bit", architecture: "Blackwell", power: "145 W", releaseYear: 2025, recommendedPSU: "550 W", cores: "3840 CUDA", baseClock: "2.28 GHz", boostClock: "2.50 GHz", memoryBandwidth: "448 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 5060 Ti 8GB", manufacturer: "NVIDIA", memory: "8 GB GDDR7", memoryBus: "128-bit", architecture: "Blackwell", power: "180 W", releaseYear: 2025, recommendedPSU: "600 W", cores: "4608 CUDA", baseClock: "2.41 GHz", boostClock: "2.57 GHz", memoryBandwidth: "448 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 5060 Ti 16GB", manufacturer: "NVIDIA", memory: "16 GB GDDR7", memoryBus: "128-bit", architecture: "Blackwell", power: "180 W", releaseYear: 2025, recommendedPSU: "600 W", cores: "4608 CUDA", baseClock: "2.41 GHz", boostClock: "2.57 GHz", memoryBandwidth: "448 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 5070", manufacturer: "NVIDIA", memory: "12 GB GDDR7", memoryBus: "192-bit", architecture: "Blackwell", power: "250 W", releaseYear: 2025, recommendedPSU: "650 W", cores: "6144 CUDA", baseClock: "2.33 GHz", boostClock: "2.51 GHz", memoryBandwidth: "672 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 5070 Ti", manufacturer: "NVIDIA", memory: "16 GB GDDR7", memoryBus: "256-bit", architecture: "Blackwell", power: "300 W", releaseYear: 2025, recommendedPSU: "750 W", cores: "8960 CUDA", baseClock: "2.30 GHz", boostClock: "2.45 GHz", memoryBandwidth: "896 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 5080", manufacturer: "NVIDIA", memory: "16 GB GDDR7", memoryBus: "256-bit", architecture: "Blackwell", power: "360 W", releaseYear: 2025, recommendedPSU: "850 W", cores: "10752 CUDA", baseClock: "2.30 GHz", boostClock: "2.62 GHz", memoryBandwidth: "960 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 5090", manufacturer: "NVIDIA", memory: "32 GB GDDR7", memoryBus: "512-bit", architecture: "Blackwell", power: "575 W", releaseYear: 2025, recommendedPSU: "1000 W", cores: "21760 CUDA", baseClock: "2.01 GHz", boostClock: "2.41 GHz", memoryBandwidth: "1792 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },

    // NVIDIA RTX 40 SERIES
    { name: "NVIDIA GeForce RTX 4090", manufacturer: "NVIDIA", memory: "24 GB GDDR6X", memoryBus: "384-bit", architecture: "Ada Lovelace", power: "450 W", releaseYear: 2022, recommendedPSU: "850 W", cores: "16384 CUDA", baseClock: "2.23 GHz", boostClock: "2.52 GHz", memoryBandwidth: "1008 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 4080 SUPER", manufacturer: "NVIDIA", memory: "16 GB GDDR6X", memoryBus: "256-bit", architecture: "Ada Lovelace", power: "320 W", releaseYear: 2024, recommendedPSU: "750 W", cores: "10240 CUDA", baseClock: "2.29 GHz", boostClock: "2.55 GHz", memoryBandwidth: "736 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 4080", manufacturer: "NVIDIA", memory: "16 GB GDDR6X", memoryBus: "256-bit", architecture: "Ada Lovelace", power: "320 W", releaseYear: 2022, recommendedPSU: "750 W", cores: "9728 CUDA", baseClock: "2.21 GHz", boostClock: "2.51 GHz", memoryBandwidth: "716.8 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 4070 Ti SUPER", manufacturer: "NVIDIA", memory: "16 GB GDDR6X", memoryBus: "256-bit", architecture: "Ada Lovelace", power: "285 W", releaseYear: 2024, recommendedPSU: "700 W", cores: "8448 CUDA", baseClock: "2.34 GHz", boostClock: "2.61 GHz", memoryBandwidth: "672 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 4070 Ti", manufacturer: "NVIDIA", memory: "12 GB GDDR6X", memoryBus: "192-bit", architecture: "Ada Lovelace", power: "285 W", releaseYear: 2023, recommendedPSU: "700 W", cores: "7680 CUDA", baseClock: "2.31 GHz", boostClock: "2.61 GHz", memoryBandwidth: "504 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 4070 SUPER", manufacturer: "NVIDIA", memory: "12 GB GDDR6X", memoryBus: "192-bit", architecture: "Ada Lovelace", power: "220 W", releaseYear: 2024, recommendedPSU: "650 W", cores: "7168 CUDA", baseClock: "1.98 GHz", boostClock: "2.48 GHz", memoryBandwidth: "504 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 4070", manufacturer: "NVIDIA", memory: "12 GB GDDR6X", memoryBus: "192-bit", architecture: "Ada Lovelace", power: "200 W", releaseYear: 2023, recommendedPSU: "650 W", cores: "5888 CUDA", baseClock: "1.92 GHz", boostClock: "2.48 GHz", memoryBandwidth: "504 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 4060 Ti 16GB", manufacturer: "NVIDIA", memory: "16 GB GDDR6", memoryBus: "128-bit", architecture: "Ada Lovelace", power: "165 W", releaseYear: 2023, recommendedPSU: "550 W", cores: "4352 CUDA", baseClock: "2.31 GHz", boostClock: "2.54 GHz", memoryBandwidth: "288 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 4060 Ti 8GB", manufacturer: "NVIDIA", memory: "8 GB GDDR6", memoryBus: "128-bit", architecture: "Ada Lovelace", power: "160 W", releaseYear: 2023, recommendedPSU: "550 W", cores: "4352 CUDA", baseClock: "2.31 GHz", boostClock: "2.54 GHz", memoryBandwidth: "288 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 4060", manufacturer: "NVIDIA", memory: "8 GB GDDR6", memoryBus: "128-bit", architecture: "Ada Lovelace", power: "115 W", releaseYear: 2023, recommendedPSU: "550 W", cores: "3072 CUDA", baseClock: "1.83 GHz", boostClock: "2.46 GHz", memoryBandwidth: "272 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },

    // NVIDIA RTX 30 SERIES
    { name: "NVIDIA GeForce RTX 3090 Ti", manufacturer: "NVIDIA", memory: "24 GB GDDR6X", memoryBus: "384-bit", architecture: "Ampere", power: "450 W", releaseYear: 2022, recommendedPSU: "850 W", cores: "10752 CUDA", baseClock: "1.56 GHz", boostClock: "1.86 GHz", memoryBandwidth: "1008 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 3090", manufacturer: "NVIDIA", memory: "24 GB GDDR6X", memoryBus: "384-bit", architecture: "Ampere", power: "350 W", releaseYear: 2020, recommendedPSU: "750 W", cores: "10496 CUDA", baseClock: "1.40 GHz", boostClock: "1.70 GHz", memoryBandwidth: "936 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 3080 Ti", manufacturer: "NVIDIA", memory: "12 GB GDDR6X", memoryBus: "384-bit", architecture: "Ampere", power: "350 W", releaseYear: 2021, recommendedPSU: "750 W", cores: "10240 CUDA", baseClock: "1.37 GHz", boostClock: "1.67 GHz", memoryBandwidth: "912 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 3080 12GB", manufacturer: "NVIDIA", memory: "12 GB GDDR6X", memoryBus: "384-bit", architecture: "Ampere", power: "350 W", releaseYear: 2022, recommendedPSU: "750 W", cores: "8960 CUDA", baseClock: "1.26 GHz", boostClock: "1.71 GHz", memoryBandwidth: "912 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 3080 10GB", manufacturer: "NVIDIA", memory: "10 GB GDDR6X", memoryBus: "320-bit", architecture: "Ampere", power: "320 W", releaseYear: 2020, recommendedPSU: "750 W", cores: "8704 CUDA", baseClock: "1.44 GHz", boostClock: "1.71 GHz", memoryBandwidth: "760 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 3070 Ti", manufacturer: "NVIDIA", memory: "8 GB GDDR6X", memoryBus: "256-bit", architecture: "Ampere", power: "290 W", releaseYear: 2021, recommendedPSU: "750 W", cores: "6144 CUDA", baseClock: "1.58 GHz", boostClock: "1.77 GHz", memoryBandwidth: "608 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 3070", manufacturer: "NVIDIA", memory: "8 GB GDDR6", memoryBus: "256-bit", architecture: "Ampere", power: "220 W", releaseYear: 2020, recommendedPSU: "650 W", cores: "5888 CUDA", baseClock: "1.50 GHz", boostClock: "1.73 GHz", memoryBandwidth: "448 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 3060 Ti", manufacturer: "NVIDIA", memory: "8 GB GDDR6", memoryBus: "256-bit", architecture: "Ampere", power: "200 W", releaseYear: 2020, recommendedPSU: "600 W", cores: "4864 CUDA", baseClock: "1.41 GHz", boostClock: "1.67 GHz", memoryBandwidth: "448 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 3060 12GB", manufacturer: "NVIDIA", memory: "12 GB GDDR6", memoryBus: "192-bit", architecture: "Ampere", power: "170 W", releaseYear: 2021, recommendedPSU: "550 W", cores: "3584 CUDA", baseClock: "1.32 GHz", boostClock: "1.78 GHz", memoryBandwidth: "360 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "NVIDIA GeForce RTX 3050 8GB", manufacturer: "NVIDIA", memory: "8 GB GDDR6", memoryBus: "128-bit", architecture: "Ampere", power: "130 W", releaseYear: 2022, recommendedPSU: "550 W", cores: "2560 CUDA", baseClock: "1.55 GHz", boostClock: "1.78 GHz", memoryBandwidth: "224 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },

    // AMD RADEON RX 9000 SERIES
    { name: "AMD Radeon RX 9060 XT 8GB", manufacturer: "AMD", memory: "8 GB GDDR6", memoryBus: "128-bit", architecture: "RDNA 4", power: "150 W", releaseYear: 2025, recommendedPSU: "650 W", cores: "2048 Stream Processors", baseClock: "2.53 GHz", boostClock: "3.13 GHz", memoryBandwidth: "320 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 9060 XT 16GB", manufacturer: "AMD", memory: "16 GB GDDR6", memoryBus: "128-bit", architecture: "RDNA 4", power: "160 W", releaseYear: 2025, recommendedPSU: "650 W", cores: "2048 Stream Processors", baseClock: "2.53 GHz", boostClock: "3.13 GHz", memoryBandwidth: "320 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 9070", manufacturer: "AMD", memory: "16 GB GDDR6", memoryBus: "256-bit", architecture: "RDNA 4", power: "220 W", releaseYear: 2025, recommendedPSU: "650 W", cores: "3584 Stream Processors", baseClock: "2.07 GHz", boostClock: "2.52 GHz", memoryBandwidth: "640 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 9070 XT", manufacturer: "AMD", memory: "16 GB GDDR6", memoryBus: "256-bit", architecture: "RDNA 4", power: "304 W", releaseYear: 2025, recommendedPSU: "750 W", cores: "4096 Stream Processors", baseClock: "2.40 GHz", boostClock: "2.97 GHz", memoryBandwidth: "640 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },

    // AMD RADEON RX 7000 SERIES
    { name: "AMD Radeon RX 7600", manufacturer: "AMD", memory: "8 GB GDDR6", memoryBus: "128-bit", architecture: "RDNA 3", power: "165 W", releaseYear: 2023, recommendedPSU: "550 W", cores: "2048 Stream Processors", baseClock: "2.25 GHz", boostClock: "2.66 GHz", memoryBandwidth: "288 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 7600 XT", manufacturer: "AMD", memory: "16 GB GDDR6", memoryBus: "128-bit", architecture: "RDNA 3", power: "190 W", releaseYear: 2024, recommendedPSU: "600 W", cores: "2048 Stream Processors", baseClock: "2.47 GHz", boostClock: "2.76 GHz", memoryBandwidth: "288 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 7700 XT", manufacturer: "AMD", memory: "12 GB GDDR6", memoryBus: "192-bit", architecture: "RDNA 3", power: "245 W", releaseYear: 2023, recommendedPSU: "700 W", cores: "3456 Stream Processors", baseClock: "2.17 GHz", boostClock: "2.54 GHz", memoryBandwidth: "432 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 7800 XT", manufacturer: "AMD", memory: "16 GB GDDR6", memoryBus: "256-bit", architecture: "RDNA 3", power: "263 W", releaseYear: 2023, recommendedPSU: "700 W", cores: "3840 Stream Processors", baseClock: "2.12 GHz", boostClock: "2.43 GHz", memoryBandwidth: "624 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 7900 GRE", manufacturer: "AMD", memory: "16 GB GDDR6", memoryBus: "256-bit", architecture: "RDNA 3", power: "260 W", releaseYear: 2024, recommendedPSU: "700 W", cores: "5120 Stream Processors", baseClock: "1.88 GHz", boostClock: "2.25 GHz", memoryBandwidth: "576 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 7900 XT", manufacturer: "AMD", memory: "20 GB GDDR6", memoryBus: "320-bit", architecture: "RDNA 3", power: "315 W", releaseYear: 2022, recommendedPSU: "750 W", cores: "5376 Stream Processors", baseClock: "2.00 GHz", boostClock: "2.40 GHz", memoryBandwidth: "800 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 7900 XTX", manufacturer: "AMD", memory: "24 GB GDDR6", memoryBus: "384-bit", architecture: "RDNA 3", power: "355 W", releaseYear: 2022, recommendedPSU: "800 W", cores: "6144 Stream Processors", baseClock: "2.30 GHz", boostClock: "2.50 GHz", memoryBandwidth: "960 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },

    // AMD RADEON RX 6000 SERIES
    { name: "AMD Radeon RX 6950 XT", manufacturer: "AMD", memory: "16 GB GDDR6", memoryBus: "256-bit", architecture: "RDNA 2", power: "335 W", releaseYear: 2022, recommendedPSU: "850 W", cores: "5120 Stream Processors", baseClock: "2.10 GHz", boostClock: "2.31 GHz", memoryBandwidth: "576 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 6900 XT", manufacturer: "AMD", memory: "16 GB GDDR6", memoryBus: "256-bit", architecture: "RDNA 2", power: "300 W", releaseYear: 2020, recommendedPSU: "850 W", cores: "5120 Stream Processors", baseClock: "2.02 GHz", boostClock: "2.25 GHz", memoryBandwidth: "512 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 6800 XT", manufacturer: "AMD", memory: "16 GB GDDR6", memoryBus: "256-bit", architecture: "RDNA 2", power: "300 W", releaseYear: 2020, recommendedPSU: "750 W", cores: "4608 Stream Processors", baseClock: "2.02 GHz", boostClock: "2.25 GHz", memoryBandwidth: "512 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 6800", manufacturer: "AMD", memory: "16 GB GDDR6", memoryBus: "256-bit", architecture: "RDNA 2", power: "250 W", releaseYear: 2020, recommendedPSU: "650 W", cores: "3840 Stream Processors", baseClock: "1.82 GHz", boostClock: "2.11 GHz", memoryBandwidth: "512 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 6750 XT", manufacturer: "AMD", memory: "12 GB GDDR6", memoryBus: "192-bit", architecture: "RDNA 2", power: "250 W", releaseYear: 2022, recommendedPSU: "650 W", cores: "2560 Stream Processors", baseClock: "2.50 GHz", boostClock: "2.60 GHz", memoryBandwidth: "432 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 6700 XT", manufacturer: "AMD", memory: "12 GB GDDR6", memoryBus: "192-bit", architecture: "RDNA 2", power: "230 W", releaseYear: 2021, recommendedPSU: "650 W", cores: "2560 Stream Processors", baseClock: "2.42 GHz", boostClock: "2.58 GHz", memoryBandwidth: "384 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 6650 XT", manufacturer: "AMD", memory: "8 GB GDDR6", memoryBus: "128-bit", architecture: "RDNA 2", power: "176 W", releaseYear: 2022, recommendedPSU: "600 W", cores: "2048 Stream Processors", baseClock: "2.41 GHz", boostClock: "2.64 GHz", memoryBandwidth: "280 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 6600 XT", manufacturer: "AMD", memory: "8 GB GDDR6", memoryBus: "128-bit", architecture: "RDNA 2", power: "160 W", releaseYear: 2021, recommendedPSU: "500 W", cores: "2048 Stream Processors", baseClock: "2.36 GHz", boostClock: "2.59 GHz", memoryBandwidth: "256 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "AMD Radeon RX 6600", manufacturer: "AMD", memory: "8 GB GDDR6", memoryBus: "128-bit", architecture: "RDNA 2", power: "132 W", releaseYear: 2021, recommendedPSU: "450 W", cores: "1792 Stream Processors", baseClock: "2.04 GHz", boostClock: "2.49 GHz", memoryBandwidth: "224 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },

    // INTEL ARC DESKTOP SERIES
    { name: "Intel Arc B580", manufacturer: "Intel", memory: "12 GB GDDR6", memoryBus: "192-bit", architecture: "Xe2 (Battlemage)", power: "190 W", releaseYear: 2024, recommendedPSU: "600 W", cores: "20 Xe-cores", baseClock: "Nincs egységes adat", boostClock: "2.67 GHz", memoryBandwidth: "456 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "Intel Arc B570", manufacturer: "Intel", memory: "10 GB GDDR6", memoryBus: "160-bit", architecture: "Xe2 (Battlemage)", power: "150 W", releaseYear: 2025, recommendedPSU: "550 W", cores: "18 Xe-cores", baseClock: "Nincs egységes adat", boostClock: "2.50 GHz", memoryBandwidth: "380 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "Intel Arc A770 16GB", manufacturer: "Intel", memory: "16 GB GDDR6", memoryBus: "256-bit", architecture: "Xe HPG (Alchemist)", power: "225 W", releaseYear: 2022, recommendedPSU: "600 W", cores: "32 Xe-cores", baseClock: "Nincs egységes adat", boostClock: "2.10 GHz", memoryBandwidth: "512 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "Intel Arc A770 8GB", manufacturer: "Intel", memory: "8 GB GDDR6", memoryBus: "256-bit", architecture: "Xe HPG (Alchemist)", power: "225 W", releaseYear: 2022, recommendedPSU: "600 W", cores: "32 Xe-cores", baseClock: "Nincs egységes adat", boostClock: "2.10 GHz", memoryBandwidth: "512 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "Intel Arc A750", manufacturer: "Intel", memory: "8 GB GDDR6", memoryBus: "256-bit", architecture: "Xe HPG (Alchemist)", power: "225 W", releaseYear: 2022, recommendedPSU: "600 W", cores: "28 Xe-cores", baseClock: "Nincs egységes adat", boostClock: "2.05 GHz", memoryBandwidth: "512 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "Intel Arc A580", manufacturer: "Intel", memory: "8 GB GDDR6", memoryBus: "256-bit", architecture: "Xe HPG (Alchemist)", power: "185 W", releaseYear: 2023, recommendedPSU: "550 W", cores: "24 Xe-cores", baseClock: "Nincs egységes adat", boostClock: "1.70 GHz", memoryBandwidth: "512 GB/s", directX: "12 Ultimate", rayTracing: "Igen" },
    { name: "Intel Arc A380", manufacturer: "Intel", memory: "6 GB GDDR6", memoryBus: "96-bit", architecture: "Xe HPG (Alchemist)", power: "75 W", releaseYear: 2022, recommendedPSU: "350 W", cores: "8 Xe-cores", baseClock: "Nincs egységes adat", boostClock: "2.00 GHz", memoryBandwidth: "186 GB/s", directX: "12 Ultimate", rayTracing: "Igen" }
];



const gpu1 = document.getElementById("gpu1");
const gpu2 = document.getElementById("gpu2");

const comparisonTable = document.getElementById("comparisonTable");
const comparisonBody = document.getElementById("comparisonBody");
const error = document.getElementById("error");


const gpuFilter = document.getElementById("gpuFilter");


function loadGPUs() {
    if (!gpu1 || !gpu2 || !gpuFilter) {
        console.error("Nem található valamelyik GPU-választó HTML-elem!");
        return;
    }

    gpu1.innerHTML = "";
    gpu2.innerHTML = "";

    gpus.forEach((gpu, index) => {
        if (
            gpuFilter.value !== "all" &&
            gpu.manufacturer !== gpuFilter.value
        ) {
            return;
        }

        const option1 = document.createElement("option");
        option1.value = index;
        option1.textContent = gpu.name;

        const option2 = document.createElement("option");
        option2.value = index;
        option2.textContent = gpu.name;

        gpu1.appendChild(option1);
        gpu2.appendChild(option2);
    });

    if (gpu2.options.length > 1) {
        gpu2.selectedIndex = 1;
    }

    if (comparisonTable) {
        comparisonTable.style.display = "none";
    }

    if (error) {
        error.textContent = "";
    }
}

if (gpuFilter) {
    gpuFilter.addEventListener("change", loadGPUs);
}

function compareGPUs() {
    const first = gpus[gpu1.value];
    const second = gpus[gpu2.value];

    if (gpu1.value === gpu2.value) {
        error.textContent = t(
            "Kérlek, két különböző videókártyát válassz!",
            "Please select two different graphics cards!"
        );
        comparisonTable.style.display = "none";
        return;
    }

    error.textContent = "";

    document.getElementById("name1").textContent = first.name;
    document.getElementById("name2").textContent = second.name;

    const specifications = [
        {
            label: t("Gyártó", "Manufacturer"),
            property: "manufacturer",
            direction: "none"
        },
        {
            label: t("Megjelenési év", "Release Year"),
            property: "releaseYear",
            direction: "none"
        },
        {
            label: t("Memória", "Memory"),
            property: "memory",
            direction: "higher"
        },
        {
            label: t("Memóriabusz", "Memory Bus"),
            property: "memoryBus",
            direction: "higher"
        },
        {
            label: t("Memóriasávszélesség", "Memory Bandwidth"),
            property: "memoryBandwidth",
            direction: "higher"
        },
        {
            label: t("Architektúra", "Architecture"),
            property: "architecture",
            direction: "none"
        },
        {
            label: t("GPU-magok száma", "GPU Cores"),
            property: "cores",
            direction: "none"
        },
        {
            label: t("Alapórajel", "Base Clock"),
            property: "baseClock",
            direction: "higher"
        },
        {
            label: t("Boost órajel", "Boost Clock"),
            property: "boostClock",
            direction: "higher"
        },
        {
            label: t("Fogyasztás (TGP/TBP)", "Power Consumption (TGP/TBP)"),
            property: "power",
            direction: "lower"
        },
        {
            label: t("Ajánlott tápegység", "Recommended PSU"),
            property: "recommendedPSU",
            direction: "none"
        },
        {
            label: "DirectX",
            property: "directX",
            direction: "none"
        },
        {
            label: t("Ray Tracing támogatás", "Ray Tracing Support"),
            property: "rayTracing",
            direction: "none"
        }
    ];

    comparisonBody.innerHTML = "";

    specifications.forEach(spec => {
        const row = document.createElement("tr");

        const value1 = first[spec.property] ?? "N/A";
        const value2 = second[spec.property] ?? "N/A";

        const number1 = parseFloat(value1);
        const number2 = parseFloat(value2);

        let class1 = "";
        let class2 = "";

        if (
            spec.direction !== "none" &&
            Number.isFinite(number1) &&
            Number.isFinite(number2) &&
            number1 !== number2
        ) {
            const firstWins = spec.direction === "higher"
                ? number1 > number2
                : number1 < number2;

            class1 = firstWins ? "winner" : "";
            class2 = firstWins ? "" : "winner";
        } else if (value1 === value2) {
            class1 = "equal";
            class2 = "equal";
        }

        const labelCell = document.createElement("td");
        labelCell.textContent = spec.label;

        const valueCell1 = document.createElement("td");
        valueCell1.textContent = value1;
        valueCell1.className = class1;

        const valueCell2 = document.createElement("td");
        valueCell2.textContent = value2;
        valueCell2.className = class2;

        row.appendChild(labelCell);
        row.appendChild(valueCell1);
        row.appendChild(valueCell2);

        comparisonBody.appendChild(row);
    });

    comparisonTable.style.display = "table";
}




loadGPUs();

const fpsDatabase = {
    "1080p": {
        "NVIDIA GeForce RTX 5090": { min: 145.2, avg: 240.0 },
        "NVIDIA GeForce RTX 5080": { min: 139.5, avg: 216.5 },
        "AMD Radeon RX 7900 XTX": { min: 135.7, avg: 206.3 },
        "AMD Radeon RX 9070 XT": { min: 127.0, avg: 195.4 },
        "NVIDIA GeForce RTX 5070 Ti": { min: 127.8, avg: 200.5 },
        "AMD Radeon RX 9070": { min: 113.8, avg: 175.6 },
        "NVIDIA GeForce RTX 5070": { min: 107.0, avg: 166.3 },
        "AMD Radeon RX 7700 XT": { min: 91.4, avg: 124.1 },
        "NVIDIA GeForce RTX 5060 Ti 16GB": { min: 93.7, avg: 123.6 },
        "NVIDIA GeForce RTX 5060 Ti 8GB": { min: 92.9, avg: 123.0 },
        "AMD Radeon RX 9060 XT 16GB": { min: 85.3, avg: 114.6 },
        "NVIDIA GeForce RTX 5060": { min: 84.7, avg: 110.8 },
        "AMD Radeon RX 9060 XT 8GB": { min: 80.2, avg: 100.7 },
        "AMD Radeon RX 7600": { min: 63.9, avg: 82.7 }
    },

    "1440p": {
        "NVIDIA GeForce RTX 5090": { min: 137.7, avg: 217.1 },
        "NVIDIA GeForce RTX 5080": { min: 97.9, avg: 149.7 },
        "AMD Radeon RX 7900 XTX": { min: 98.0, avg: 142.0 },
        "AMD Radeon RX 9070 XT": { min: 93.5, avg: 133.4 },
        "NVIDIA GeForce RTX 5070 Ti": { min: 86.3, avg: 129.9 },
        "AMD Radeon RX 9070": { min: 85.5, avg: 117.4 },
        "NVIDIA GeForce RTX 5070": { min: 77.6, avg: 106.2 },
        "AMD Radeon RX 7700 XT": { min: 61.8, avg: 79.4 },
        "NVIDIA GeForce RTX 5060 Ti 16GB": { min: 62.7, avg: 79.0 },
        "NVIDIA GeForce RTX 5060 Ti 8GB": { min: 62.4, avg: 78.5 },
        "AMD Radeon RX 9060 XT 16GB": { min: 56.5, avg: 72.7 },
        "AMD Radeon RX 9060 XT 8GB": { min: 54.2, avg: 69.8 },
        "NVIDIA GeForce RTX 5060": { min: 55.1, avg: 68.5 }
    },

    "4k": {
        "NVIDIA GeForce RTX 5090": { min: 78.2, avg: 111.9 },
        "NVIDIA GeForce RTX 5080": { min: 53.6, avg: 72.3 },
        "AMD Radeon RX 7900 XTX": { min: 51.2, avg: 65.4 },
        "AMD Radeon RX 9070 XT": { min: 48.5, avg: 63.4 },
        "NVIDIA GeForce RTX 5070 Ti": { min: 44.2, avg: 59.7 },
        "AMD Radeon RX 9070": { min: 42.6, avg: 54.4 },
        "NVIDIA GeForce RTX 5070": { min: 37.7, avg: 48.2 }
    }
};

const rdr2Database = {
    "1440p": {
        "NVIDIA GeForce RTX 5070 Ti": {
            avg: 133,
            low: 99,
            status: "Mért"
        },
        "AMD Radeon RX 9070": {
            avg: 124,
            low: 100,
            status: "Mért"
        },
        "AMD Radeon RX 9070 XT": {
            avg: 142,
            low: 113,
            status: "Mért"
        }
    }
};

const rdr2Source =
    "https://gpubattle.com/guides/red-dead-redemption-2-gpu-benchmarks";


const fortniteDatabase = {
    performance: {
        "1080p": {},
        "1440p": {},
        "4k": {}
    },

    dx12: {
        "1080p": {},

        "1440p": {
            "NVIDIA GeForce RTX 5060 Ti 16GB": {
                avg: 78,
                status: "Mért"
            },
            "AMD Radeon RX 9070 XT": {
                avg: 120,
                status: "Mért"
            }
        },

        "4k": {
            "NVIDIA GeForce RTX 5060 Ti 16GB": {
                avg: 44,
                status: "Mért"
            },
            "AMD Radeon RX 9070 XT": {
                avg: 66,
                status: "Mért"
            }
        }
    }
};

const fortniteSource =
    "https://www.techspot.com/review/3176-madness-9070-xt-vs-5060-ti/";

// CALL OF DUTY: WARZONE – ULTRA
// Átlag FPS, felskálázással, a forrás tesztbeállításai szerint.

const warzoneDatabase = {
    "1080p": {
        "NVIDIA GeForce RTX 5090": 289,
        "NVIDIA GeForce RTX 5080": 222,
        "NVIDIA GeForce RTX 5070 Ti": 221,
        "NVIDIA GeForce RTX 5070": 170,
        "NVIDIA GeForce RTX 5060 Ti 16GB": 130,
        "NVIDIA GeForce RTX 5060": 127,

        "AMD Radeon RX 9070 XT": 267,
        "AMD Radeon RX 9070": 231,
        "AMD Radeon RX 9060 XT 16GB": 173,
        "AMD Radeon RX 7900 XTX": 241,
        "AMD Radeon RX 7800 XT": 190,
        "AMD Radeon RX 7600": 96
    },

    "1440p": {
        "NVIDIA GeForce RTX 5090": 216,
        "NVIDIA GeForce RTX 5080": 160,
        "NVIDIA GeForce RTX 5070 Ti": 147,
        "NVIDIA GeForce RTX 5070": 120,
        "NVIDIA GeForce RTX 5060 Ti 16GB": 92,
        "NVIDIA GeForce RTX 5060": 83,

        "AMD Radeon RX 9070 XT": 198,
        "AMD Radeon RX 9070": 177,
        "AMD Radeon RX 9060 XT 16GB": 120,
        "AMD Radeon RX 7900 XTX": 187,
        "AMD Radeon RX 7800 XT": 134,
        "AMD Radeon RX 7600": 67
    },

    "4k": {
        "NVIDIA GeForce RTX 5090": 146,
        "NVIDIA GeForce RTX 5080": 99,
        "NVIDIA GeForce RTX 5070 Ti": 87,
        "NVIDIA GeForce RTX 5070": 67,
        "NVIDIA GeForce RTX 5060 Ti 16GB": 50,
        "NVIDIA GeForce RTX 5060": 48,

        "AMD Radeon RX 9070 XT": 108,
        "AMD Radeon RX 9070": 96,
        "AMD Radeon RX 9060 XT 16GB": 60,
        "AMD Radeon RX 7900 XTX": 115,
        "AMD Radeon RX 7800 XT": 78,
        "AMD Radeon RX 7600": 39
    }
};

const warzoneSource =
    "https://pcspecs.io/tools/fps-calculator/call-of-duty-warzone";


// MICROSOFT FLIGHT SIMULATOR 2024
// High beállítás, natív felbontás, becsült átlag FPS.

const msfsDatabase = {
    "1080p": {
        "NVIDIA GeForce RTX 5090": 60,
        "NVIDIA GeForce RTX 5080": 60,
        "NVIDIA GeForce RTX 5070 Ti": 59,
        "NVIDIA GeForce RTX 5070": 58,
        "NVIDIA GeForce RTX 5060 Ti 16GB": 52,
        "NVIDIA GeForce RTX 5060": 47,

        "AMD Radeon RX 9070 XT": 59,
        "AMD Radeon RX 9070": 58,
        "AMD Radeon RX 9060 XT 16GB": 50,
        "AMD Radeon RX 7600": 36
    },

    "1440p": {
        "NVIDIA GeForce RTX 5090": 60,
        "NVIDIA GeForce RTX 5080": 59,
        "NVIDIA GeForce RTX 5070 Ti": 58,
        "NVIDIA GeForce RTX 5070": 54,
        "NVIDIA GeForce RTX 5060 Ti 16GB": 44,
        "NVIDIA GeForce RTX 5060": 34,

        "AMD Radeon RX 9070 XT": 58,
        "AMD Radeon RX 9070": 56,
        "AMD Radeon RX 9060 XT 16GB": 42,
        "AMD Radeon RX 7600": 24
    },

    "4k": {
        "NVIDIA GeForce RTX 5090": 59,
        "NVIDIA GeForce RTX 5080": 52,
        "NVIDIA GeForce RTX 5070 Ti": 47,
        "NVIDIA GeForce RTX 5070": 38,
        "NVIDIA GeForce RTX 5060 Ti 16GB": 27,
        "NVIDIA GeForce RTX 5060": 14,

        "AMD Radeon RX 9070 XT": 47,
        "AMD Radeon RX 9070": 43,
        "AMD Radeon RX 9060 XT 16GB": 27,
        "AMD Radeon RX 7600": 10
    }
};

const msfsSource =
    "https://www.fpsforecast.com/games/microsoft-flight-simulator-2024/";


// GPU teljesítményindex – ideiglenes becslési alap.
// Ezek nem mért FPS-értékek!
const gpuPerformanceIndex = {
    "NVIDIA GeForce RTX 5090": 100,
    "NVIDIA GeForce RTX 5080": 78,
    "NVIDIA GeForce RTX 5070 Ti": 65,
    "NVIDIA GeForce RTX 5070": 54,
    "NVIDIA GeForce RTX 5060 Ti 16GB": 43,
    "NVIDIA GeForce RTX 5060 Ti 8GB": 42,
    "NVIDIA GeForce RTX 5060": 36,
    "NVIDIA GeForce RTX 4090": 88,
    "NVIDIA GeForce RTX 4080 SUPER": 75,
    "NVIDIA GeForce RTX 4080": 70,
    "NVIDIA GeForce RTX 4070 Ti SUPER": 65,
    "NVIDIA GeForce RTX 4070 Ti": 59,
    "NVIDIA GeForce RTX 4070 SUPER": 55,
    "NVIDIA GeForce RTX 4070": 48,
    "NVIDIA GeForce RTX 4060 Ti 16GB": 35,
    "NVIDIA GeForce RTX 4060 Ti 8GB": 34,
    "NVIDIA GeForce RTX 4060": 29,
    "NVIDIA GeForce RTX 3090 Ti": 65,
    "NVIDIA GeForce RTX 3090": 61,
    "NVIDIA GeForce RTX 3080 Ti": 58,
    "NVIDIA GeForce RTX 3080 12GB": 55,
    "NVIDIA GeForce RTX 3080 10GB": 52,
    "NVIDIA GeForce RTX 3070 Ti": 40,
    "NVIDIA GeForce RTX 3070": 37,
    "NVIDIA GeForce RTX 3060 Ti": 32,
    "NVIDIA GeForce RTX 3060 12GB": 25,
    "NVIDIA GeForce RTX 3050 8GB": 15,
    "AMD Radeon RX 9070 XT": 68,
    "AMD Radeon RX 9070": 58,
    "AMD Radeon RX 9060 XT 16GB": 42,
    "AMD Radeon RX 9060 XT 8GB": 39,
    "AMD Radeon RX 7900 XTX": 75,
    "AMD Radeon RX 7900 XT": 65,
    "AMD Radeon RX 7900 GRE": 54,
    "AMD Radeon RX 7800 XT": 48,
    "AMD Radeon RX 7700 XT": 40,
    "AMD Radeon RX 7600 XT": 29,
    "AMD Radeon RX 7600": 25,
    "AMD Radeon RX 6950 XT": 58,
    "AMD Radeon RX 6900 XT": 54,
    "AMD Radeon RX 6800 XT": 49,
    "AMD Radeon RX 6800": 43,
    "AMD Radeon RX 6750 XT": 35,
    "AMD Radeon RX 6700 XT": 33,
    "AMD Radeon RX 6650 XT": 25,
    "AMD Radeon RX 6600 XT": 23,
    "AMD Radeon RX 6600": 20,
    "Intel Arc B580": 30,
    "Intel Arc B570": 25,
    "Intel Arc A770 16GB": 24,
    "Intel Arc A770 8GB": 23,
    "Intel Arc A750": 21,
    "Intel Arc A580": 17,
    "Intel Arc A380": 8
};

let fpsHasRun = false;

function compareFPS() {
    const first = gpus[gpu1.value];
    const second = gpus[gpu2.value];

    const game = document.getElementById("fpsGame").value;
    const resolution = document.getElementById("fpsResolution").value;
    const results = document.getElementById("fpsResults");

    fpsHasRun = true;

    const databases = {
        cyberpunk: fpsDatabase[resolution],
        rdr2: rdr2Database[resolution],
        warzone: warzoneDatabase[resolution],
        msfs: msfsDatabase[resolution]
    };

    let data = null;
    let source = "";
    let gameName = "";
    let settings = "";

    if (game === "cyberpunk") {
        data = fpsDatabase[resolution];
        source = "https://tweakers.net/best-buy-guide/videokaarten/benchmarks";
        gameName = "Cyberpunk 2077";
        settings = t("Ultra grafikai beállítások", "Ultra graphics settings");
    }

    if (game === "rdr2") {
        data = rdr2Database[resolution];
        source = rdr2Source;
        gameName = "Red Dead Redemption 2";
        settings = "Favor Quality";
    }

    if (game === "warzone") {
        data = warzoneDatabase[resolution];
        source = warzoneSource;
        gameName = "Call of Duty: Warzone";
        settings = t("Ultra grafikai beállítások", "Ultra graphics settings");
    }

    if (game === "msfs") {
        data = msfsDatabase[resolution];
        source = msfsSource;
        gameName = "Microsoft Flight Simulator 2024";
        settings = t("Magas grafikai beállítások", "High graphics settings");
    }

    if (game === "fortnite") {
        const mode = document.getElementById("fortniteMode").value;
        data = fortniteDatabase[mode][resolution];
        source = fortniteSource;
        gameName = "Fortnite";
        settings = mode === "performance"
            ? "Performance Mode"
            : "DirectX 12 – Epic";
    }

    const getFPS = (gpu) => {
        if (data && data[gpu.name]) {
            const value = typeof data[gpu.name] === "object"
                ? data[gpu.name].avg
                : data[gpu.name];

            return {
                fps: value,
                estimated: false
            };
        }

        const index = gpuPerformanceIndex[gpu.name];

        if (!index) return null;

        const resolutionMultiplier = {
            "1080p": 1.8,
            "1440p": 1,
            "4k": 0.48
        };

        const gameMultiplier = {
            cyberpunk: 0.9,
            rdr2: 1.1,
            fortnite: 1.8,
            warzone: 1.5,
            msfs: 0.75
        };

        const baseFPS = 75;
        const fps = Math.round(
            baseFPS *
            (index / 50) *
            resolutionMultiplier[resolution] *
            gameMultiplier[game]
        );

        return {
            fps,
            estimated: true
        };
    };

    const a = getFPS(first);
    const b = getFPS(second);

    if (!a || !b) {
        results.innerHTML = `
            <h3>${t("Nincs elegendő adat", "Not enough data")}</h3>
            <p>${t(
                "Ehhez a videókártyához még nincs mérési vagy becslési adat.",
                "There is no benchmark or estimate available for this graphics card."
            )}</p>
        `;
        return;
    }

    const winner = a.fps > b.fps
        ? first.name
        : b.fps > a.fps
            ? second.name
            : t("Döntetlen", "Tie");

    const difference = Math.abs(a.fps - b.fps) /
        Math.min(a.fps, b.fps) * 100;
    const maxFPS = Math.max(a.fps, b.fps);

    const firstBarWidth = (a.fps / maxFPS) * 100;
    const secondBarWidth = (b.fps / maxFPS) * 100;
    results.innerHTML = `
        <h3>${gameName} – ${resolution.toUpperCase()}</h3>
        <p>${settings}</p>

        <div class="fps-result-grid">
            <div class="fps-card">
                <h3>${first.name}</h3>
                <strong>${a.fps} FPS</strong>
                <p>${a.estimated
                    ? t("Becsült érték", "Estimated value")
                    : t("Forrásból származó adat", "Source data")}</p>
            </div>

            <div class="fps-card">
                <h3>${second.name}</h3>
                <strong>${b.fps} FPS</strong>
                <p>${b.estimated
                    ? t("Becsült érték", "Estimated value")
                    : t("Forrásból származó adat", "Source data")}</p>
            </div>
        </div>
        <div class="fps-chart">
                <h3>${t("FPS összehasonlító diagram", "FPS Comparison Chart")}</h3>

                <div class="fps-chart-row">
                    <span>${first.name}</span>
                    <div class="fps-chart-track">
                        <div class="fps-chart-bar" style="width: ${firstBarWidth}%"></div>
                    </div>
                    <strong>${a.fps} FPS</strong>
                </div>

                <div class="fps-chart-row">
                    <span>${second.name}</span>
                    <div class="fps-chart-track">
                        <div class="fps-chart-bar" style="width: ${secondBarWidth}%"></div>
                    </div>
                    <strong>${b.fps} FPS</strong>
                </div>
        </div>
        <h3 class="fps-winner">${t("Gyorsabb:", "Faster:")} ${winner}</h3>
        <p>${t("FPS-különbség:", "FPS difference:")} ${difference.toFixed(1)}%</p>

        <p class="fps-disclaimer">
            ${t(
                "A becsült értékek tájékoztató jellegűek, nem helyettesítik a valódi teszteket. A különböző forrásokból származó mérések tesztkörülményei eltérhetnek.",
                "Estimated values are indicative only and do not replace real benchmarks. Results from different sources may use different test conditions."
            )}
        </p>

        ${source ? `<a href="${source}" target="_blank" rel="noopener noreferrer">
            ${t("Benchmark forrás megtekintése", "View benchmark source")}
        </a>` : ""}
    `;
}



const fpsGame = document.getElementById("fpsGame");
const fortniteModeContainer = document.getElementById("fortniteModeContainer");

function updateFortniteModeVisibility() {
    if (!fortniteModeContainer || !fpsGame) return;

    fortniteModeContainer.style.display =
        fpsGame.value === "fortnite" ? "block" : "none";
}

if (fpsGame) {
    fpsGame.addEventListener("change", updateFortniteModeVisibility);
    updateFortniteModeVisibility();
}

const comparisonLanguageButton = document.getElementById("languageButton");

if (comparisonLanguageButton) {
    comparisonLanguageButton.addEventListener("click", () => {
        if (comparisonTable.style.display === "table") {
            compareGPUs();
        }

        if (fpsHasRun) {
            compareFPS();
        }
    });
}


function renderFPSRanking() {
    const game = document.getElementById("fpsGame").value;
    const resolution = document.getElementById("fpsResolution").value;
    const output = document.getElementById("fpsRankingResults");

    const filterElement = document.getElementById("fpsRankingFilter");
    const selectedManufacturer = filterElement
        ? filterElement.value
        : "all";

    let data;
    let mode = "";

    if (game === "cyberpunk") {
        data = fpsDatabase[resolution];
    } else if (game === "rdr2") {
        data = rdr2Database[resolution];
    } else if (game === "fortnite") {
        mode = document.getElementById("fortniteMode").value;
        data = fortniteDatabase[mode][resolution];
    } else if (game === "warzone") {
        data = warzoneDatabase[resolution];
    } else if (game === "msfs") {
        data = msfsDatabase[resolution];
    }

    if (!data) {
        output.textContent = t(
            "Ehhez a beállításhoz nincs adat.",
            "No data is available for these settings."
        );
        return;
    }

    const resolutionMultiplier = {
        "1080p": 1.8,
        "1440p": 1,
        "4k": 0.48
    };

    const gameMultiplier = {
        cyberpunk: 0.9,
        rdr2: 1.1,
        fortnite: 1.8,
        warzone: 1.5,
        msfs: 0.75
    };

    const ranking = gpus
        .filter(gpu =>
            selectedManufacturer === "all" ||
            gpu.manufacturer === selectedManufacturer
        )
        .map(gpu => {
            const existing = data[gpu.name];

            let fps;
            let status;

            if (existing !== undefined) {
                if (typeof existing === "object") {
                    fps = existing.avg;
                    status =
                        existing.status === "Mért" ||
                        existing.status === "Measured"
                            ? t("Mért adat", "Measured")
                            : t("Becsült adat", "Estimated");
                } else {
                    fps = existing;
                    status = game === "msfs"
                        ? t("Becsült adat", "Estimated")
                        : game === "warzone"
                            ? t("Forrás szerinti adat", "Source data")
                            : t("Mért adat", "Measured");
                }
            } else {
                const index = gpuPerformanceIndex[gpu.name];

                if (!index) return null;

                fps = Math.round(
                    75 *
                    (index / 50) *
                    resolutionMultiplier[resolution] *
                    gameMultiplier[game]
                );

                status = t("Becsült adat", "Estimated");
            }

            if (!Number.isFinite(fps)) return null;

            return {
                name: gpu.name,
                fps,
                status
            };
        })
        .filter(gpu => gpu !== null);

    ranking.sort((a, b) => b.fps - a.fps);

    if (ranking.length === 0) {
        output.textContent = t(
            "Nincs megjeleníthető eredmény.",
            "No results are available."
        );
        return;
    }

    let rows = "";

    ranking.forEach((gpu, index) => {
        rows += `
            <tr>
                <td>${index + 1}.</td>
                <td>${gpu.name}</td>
                <td><strong>${gpu.fps} FPS</strong></td>
                <td>${gpu.status}</td>
            </tr>
        `;
    });

    const gameNames = {
        cyberpunk: "Cyberpunk 2077",
        rdr2: "Red Dead Redemption 2",
        fortnite: "Fortnite",
        warzone: "Call of Duty: Warzone",
        msfs: "Microsoft Flight Simulator 2024"
    };

    const modeName = game === "fortnite"
        ? (mode === "performance"
            ? "Performance Mode"
            : "DirectX 12 – Epic")
        : "";

    output.innerHTML = `
        <h3>${gameNames[game]} – ${resolution.toUpperCase()}</h3>
        ${modeName ? `<p>${modeName}</p>` : ""}

        <div class="fps-ranking-table-wrapper">
            <table class="fps-ranking-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>${t("Videókártya", "Graphics card")}</th>
                        <th>FPS</th>
                        <th>${t("Adattípus", "Data type")}</th>
                    </tr>
                </thead>
                <tbody>
                    ${rows}
                </tbody>
            </table>
        </div>

        <p class="fps-disclaimer">
            ${t(
                "A becsült értékek tájékoztató jellegűek, nem valódi benchmarkmérések. A forrásadatok tesztkörülményei eltérhetnek.",
                "Estimated values are indicative, not real benchmark measurements. Source data may use different test conditions."
            )}
        </p>
    `;
}
const showFPSRankingButton = document.getElementById("showFPSRanking");
const fpsRankingFilter = document.getElementById("fpsRankingFilter");

if (showFPSRankingButton) {
    showFPSRankingButton.addEventListener("click", renderFPSRanking);
}

if (fpsRankingFilter) {
    fpsRankingFilter.addEventListener("change", renderFPSRanking);
}
