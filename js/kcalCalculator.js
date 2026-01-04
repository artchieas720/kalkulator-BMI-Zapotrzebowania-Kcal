export function calculateKcal(weight, height, age, gender, activity, methodTypeCalculate = "mifflin") {
    let bmr = 0;

    switch (methodTypeCalculate.toLowerCase()) {
        case "mifflin":
            if (gender === "male") {
                bmr = 10 * weight + 6.25 * height - 5 * age + 5;
            } else {
                bmr = 10 * weight + 6.25 * height - 5 * age - 161;
            }
            break;

        case "harris":
            if (gender === "male") {
                bmr = 66.47 + 13.75 * weight + 5.003 * height - 6.755 * age;
            } else {
                bmr = 655.1 + 9.563 * weight + 1.850 * height - 4.676 * age;
            }
            break;
    }

    const tdee = bmr * activity;

    return {
        bmr: Math.round(bmr),
        tdee: Math.round(tdee),
    };
}
