function calculateBMI() {

    let weight = Number(document.getElementById("weight").value);
    let height = Number(document.getElementById("height").value);

    if (weight <= 0 || height <= 0) {
        alert("Please enter valid weight and height!");
        return;
    }

    height = height / 100;

    let bmi = weight / (height * height);

    document.getElementById("bmi").innerHTML =
        "Your BMI: " + bmi.toFixed(2);

    let category = "";
    let image = "";
    let dos = "";
    let donts = "";

    if (bmi < 18.5) {

        category = "Underweight";
        image = "https://i0.wp.com/2.bp.blogspot.com/-CHuGtuTD0SM/Vhrb8_TQ2qI/AAAAAAAAAb8/IjNZqINQuGU/s1600/Are-You-Underweight-Natural-Remedies-Just-For-You.jpg";

        dos = "Eat balanced meals, include protein, fruits and nuts. Consult a dietitian if needed.";

        donts = "Don't skip meals or follow restrictive diets.";

    }

    else if (bmi < 25) {

        category = "Normal Weight";
        image = "https://images.indianexpress.com/2023/01/weight-loss_200_getty.jpg";

        dos = "Eat nutritious food, exercise regularly and sleep well.";

        donts = "Don't skip meals or ignore physical activity.";

    }

    else if (bmi < 30) {

        category = "Overweight";
        image = "https://images.moneycontrol.com/static-mcnews/2024/06/20240626064144_Health-risks-of-obesity-and-weight-gain.jpg?impolicy=website&width=1280&height=720";

        dos = "Choose balanced meals, walk regularly and stay active.";

        donts = "Avoid crash diets and sugary drinks.";

    }

    else {

        category = "Obesity Range";
        image = "https://iapsm.org/blog/wp-content/uploads/2024/08/Addressing-Childhood-Obesity-in-Todays-India-A-Growing-Concern.jpg";

        dos = "Consult a healthcare professional and choose suitable physical activities.";

        donts = "Avoid extreme diets and self-medication.";

    }

    document.getElementById("category").innerHTML = category;

    document.getElementById("bmiImage").src = image;

    document.getElementById("dos").innerHTML = dos;

    document.getElementById("donts").innerHTML = donts;

    document.getElementById("output").style.display = "block";
}


function resetBMI() {

    document.getElementById("weight").value = "";
    document.getElementById("height").value = "";

    document.getElementById("output").style.display = "none";

}
