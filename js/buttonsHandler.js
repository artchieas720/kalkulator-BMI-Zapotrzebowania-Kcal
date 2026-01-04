import { activityInfo } from "./info.js";
import { calculateBMI } from "./bmiCalculator.js";
import { calculateKcal } from "./kcalCalculator.js";
import { getBMIColor } from "./colorHandler.js";
import { setupTooltips } from "./tooltip.js";
import HealthApi from "./HealthApi.js";


export function setupActivityListener() {
    const select = document.getElementById("activity");
    const outputBox = document.getElementById("activityDetails");

    const defaultInfo = activityInfo[select.value];
    outputBox.innerHTML = `
        <b>${defaultInfo.name}</b><br>
        ${defaultInfo.description}<br>
        <i>${defaultInfo.extraKcal}</i>
    `;

    select.addEventListener("change", () => {
        const info = activityInfo[select.value];
        outputBox.innerHTML = `<b>${info.name}</b><br> ${info.description}<br><br><i>${info.extraKcal}</i>`;
    });
}

export function setupFoodSearch() {
    const btn = document.getElementById("foodBtn");
    const box = document.getElementById("foodResult");

    btn.addEventListener("click", async () => {
        const q = document.getElementById("foodInput").value.trim();
        if (!q) return;

        box.innerHTML = "Trwa szukanie produktu";

        const product = await HealthApi.searchProduct(q);

        if (!product) {
            box.innerHTML = "Nie znaleziono";
            return;
        }

        box.innerHTML = `
            <strong>${product.nazwa}</strong><br>
            Kalorie: ${product.kcal} kcal<br>
            Białko: ${product.bialko} g<br>
            Tłuszcz: ${product.tluszcze} g<br>
            Węgle: ${product.wegle} g
        `;
    });
}



export function setupCalculateButton() {
    document.getElementById("calcBtn").addEventListener("click", () => {

        const weight = parseFloat(document.getElementById("weight").value);
        const height = parseFloat(document.getElementById("height").value);
        const age = parseInt(document.getElementById("age").value);
        const gender = document.querySelector("input[name='gender']:checked").value;
        const activity = parseFloat(document.getElementById("activity").value);
        const method = document.getElementById("method").value;
        const goal = document.querySelector("input[name='goal']:checked").value;

        if (!weight || !height || !age) {
            document.getElementById("results").innerHTML =
                "<p>Uzupełnij wszystkie pola!</p>";
            return;
        }

        const bmi = calculateBMI(weight, height);
        const kcal = calculateKcal(weight, height, age, gender, activity, method);
        const bmiColors = getBMIColor(bmi.category);

        let goalCalories = kcal.tdee;

        if (goal === "cut") goalCalories -= 300;
        if (goal === "bulk") goalCalories += 300;

   document.getElementById("results").innerHTML = `
    <p>
        <b class="tooltip-target" data-tooltip="BMI oznacza stosunek masy do wzrostu i pokazuje ogólny stan masy ciała.">
            BMI:
        </b>
        <span style="
            color:${bmiColors.color}; 
            background:${bmiColors.background}; 
            padding:6px; 
            border-radius:5px;">
            ${bmi.bmi} (${bmi.category})
        </span>
    </p>

    <p>
        <b class="tooltip-target" data-tooltip="BMR to podstawowa przemiana materii, czyli ilość kalorii potrzebna gdybyś leżał cały dzień.">
            BMR:
        </b> 
        ${kcal.bmr} kcal
    </p>

    <p>
        <b class="tooltip-target" data-tooltip="TDEE to całkowite dzienne zapotrzebowanie kaloryczne, uwzględniające aktywność fizyczną.">
            TDEE (utrzymanie):
        </b> 
        ${kcal.tdee} kcal
    </p>

    <p>
        <b class="tooltip-target" data-tooltip="Twój cel wpływa na ilość rekomendowanych kalorii — redukcja, utrzymanie lub masa.">
            Cel:
        </b> 
        ${
            goal === "maintain" ? "Utrzymanie" :
            goal === "cut" ? "Redukcja" :
            "Masa"
        }
    </p>

    <p>
        <b class="tooltip-target" data-tooltip="Ostateczna ilość kalorii, które powinieneś spożywać każdego dnia, aby osiągnąć wybrany cel.">
            Zalecane kcal:
        </b> 
        ${goalCalories} kcal / dzień
    </p>
`;

         setupTooltips();
    });

    
}


