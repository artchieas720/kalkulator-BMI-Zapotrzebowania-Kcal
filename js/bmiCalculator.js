export function calculateBMI(weight, height) {

    const hM = height / 100;

    const bmi = weight / (hM * hM);

    let category = "";

    if (bmi < 18.5) category = "Niedowaga";
    else if (bmi < 25) category = "Prawidłowa waga";
    else if (bmi < 30) category = "Nadwaga";
    else category = "Otyłość";

    return {
        bmi: Number(bmi.toFixed(1)),
        category
    };
}
