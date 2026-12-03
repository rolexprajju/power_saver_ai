
let appliances = [];
let monthlyUnits = 0;
let chart;

// Five-language translations
const translations = {
    en: ["Save Electricity, Save Earth 🌍",
         "Your intelligent electricity management assistant"],
    kn: ["ವಿದ್ಯುತ್ ಉಳಿಸಿ, ಭೂಮಿಯನ್ನು ರಕ್ಷಿಸಿ 🌍",
         "ನಿಮ್ಮ ಬುದ್ಧಿವಂತ ವಿದ್ಯುತ್ ನಿರ್ವಹಣಾ ಸಹಾಯಕ"],
    hi: ["बिजली बचाएं, पृथ्वी बचाएं 🌍",
         "आपका स्मार्ट बिजली प्रबंधन सहायक"],
    te: ["విద్యుత్ ఆదా చేయండి, భూమిని రక్షించండి 🌍",
         "మీ స్మార్ట్ విద్యుత్ నిర్వహణ సహాయకుడు"],
    ta: ["மின்சாரத்தை சேமியுங்கள் 🌍",
         "உங்கள் ஸ்மார்ட் மின்சார மேலாண்மை உதவியாளர்"]
};

function changeLanguage() {
    const lang = document.getElementById("language").value;
    document.getElementById("heading").innerText =
        translations[lang][0];

    document.getElementById("subtitle").innerText =
        translations[lang][1];
}

// Analyze monthly consumption
function analyzeUsage() {
    const units = Number(document.getElementById("consumption").value);
    const rate = Number(document.getElementById("rate").value);

    if (!Number.isFinite(units) || units <= 0 ||
        !Number.isFinite(rate) || rate < 0) {
        alert("Enter valid electricity units and price.");
        return;
    }

    monthlyUnits = units;

    const bill = units * rate;

    // Demonstration score, not an official efficiency rating
    const score = Math.max(0, Math.min(100,
        Math.round(100 - (units / 10))
    ));

    document.getElementById("units").innerText =
        units + " kWh";

    document.getElementById("bill").innerText =
        "₹" + bill.toFixed(2);

    document.getElementById("score").innerText =
        score + "/100";

    document.getElementById("result").innerHTML =
        "Estimated monthly bill: ₹" + bill.toFixed(2) +
        "<br>Estimated yearly bill: ₹" +
        (bill * 12).toFixed(2);

    // Illustrative electricity emissions factor
    const emissions = units * 0.7;

    document.getElementById("carbon").innerText =
        "Estimated emissions: " +
        emissions.toFixed(1) +
        " kg CO₂ (using an illustrative factor of 0.7 kg/kWh).";

    updateChart(units);
}

// Add appliances
function addAppliance() {
    const name = document.getElementById("appliance").value.trim();
    const watts = Number(document.getElementById("watts").value);
    const hours = Number(document.getElementById("hours").value);

    if (!name || !Number.isFinite(watts) || watts <= 0 ||
        !Number.isFinite(hours) || hours <= 0 || hours > 24) {
        alert("Enter a valid name, wattage and daily hours.");
        return;
    }

    appliances.push({ name, watts, hours });

    document.getElementById("appliance").value = "";
    document.getElementById("watts").value = "";
    document.getElementById("hours").value = "";

    displayAppliances();
}

// Display appliance list
function displayAppliances() {
    const list = document.getElementById("applianceList");

    list.innerHTML = "";

    appliances.forEach((item, index) => {
        const daily = (item.watts * item.hours) / 1000;

        const div = document.createElement("div");
        div.className = "appliance-item";

        const description = document.createElement("span");
        description.textContent =
            item.name + " — " + daily.toFixed(2) +
            " kWh/day";

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.onclick = () => {
            appliances.splice(index, 1);
            displayAppliances();
        };

        div.append(description, remove);
        list.appendChild(div);
    });
}

// Generate smart energy recommendations
function getAIAdvice() {
    const output = document.getElementById("suggestions");

    if (appliances.length === 0) {
        output.innerText =
            "Please add appliances first to receive recommendations.";
        return;
    }

    const sorted = [...appliances].sort((a, b) =>
        (b.watts * b.hours) - (a.watts * a.hours)
    );

    const highest = sorted[0];

    let advice = [
        "💡 Switch off lights and fans when they are not needed."]
    }