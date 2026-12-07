function calculateBMI() {

    let weight = Number(document.getElementById("weight").value);
    let height = Number(document.getElementById("height").value);

    if (weight <= 0 || height <= 0 ||
        !Number.isFinite(weight) ||
        !Number.isFinite(height)) {
        alert("Please enter valid weight and height!");
        return;
    }

    // Convert height from cm to meters
    height = height / 100;

    // BMI Formula
    let bmi = weight / (height * height);

    bmi = bmi.toFixed(2);

    let category = "";
    let image = "";
    let advice = "";
    let tips = "";

    if (bmi < 18.5) {

        category = "Underweight";
        image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStnzNQwFfFMm1wRsxt3cXSO5ROw4JVQUvtaeZBj0oc3Q&s=10";
        advice = "Your BMI is below the healthy range.";
        tips = `
            <h3>Do's</h3>
            <ul>
                <li>Eat balanced meals.</li>
                <li>Include protein-rich foods.</li>
                <li>Exercise regularly.</li>
            </ul>
            <h3>Don'ts</h3>
            <ul>
                <li>Don't skip meals.</li>
                <li>Don't depend on junk food.</li>
            </ul>
        `;

    } else if (bmi < 25) {

        category = "Normal Weight";
        image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShE0sqsbrkFxfQOY1zvjacIm9Qk1_7hxc6IEjcA1Uj0Q&s=10";
        advice = "Your BMI is within the healthy range.";
        tips = `
            <h3>Do's</h3>
            <ul>
                <li>Eat nutritious food.</li>
                <li>Drink enough water.</li>
                <li>Stay physically active.</li>
            </ul>
            <h3>Don'ts</h3>
            <ul>
                <li>Don't skip meals.</li>
                <li>Don't avoid exercise.</li>
            </ul>
        `;

    } else if (bmi < 30) {

        category = "Overweight";
        image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2hkkQ6ryZV5YA8tOeyRE9bm5rbJKnyYeBdhcHXbzqCWjYdAnKFJiRmI2b&s=10";
        advice = "Your BMI is above the healthy range.";
        tips = `
            <h3>Do's</h3>
            <ul>
                <li>Choose balanced meals.</li>
                <li>Walk or exercise regularly.</li>
                <li>Maintain good sleep habits.</li>
            </ul>
            <h3>Don'ts</h3>
            <ul>
                <li>Don't consume excess sugary drinks.</li>
                <li>Don't follow crash diets.</li>
            </ul>
        `;

    } else {

        category = "Obese";
        image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5N2LPfJ2__43lTc4YkdDs1gCiTE2WtjLAL3U5vrY1L-Rvo5v3E4M1tvKS&s=10";
        advice = "Your BMI is in the obesity range.";
        tips = `
            <h3>Do's</h3>
            <ul>
                <li>Choose healthy food habits.</li>
                <li>Start suitable physical activity.</li>
                <li>Consult a healthcare professional.</li>
            </ul>
            <h3>Don'ts</h3>
            <ul>
                <li>Don't try extreme diets.</li>
                <li>Don't ignore your health.</li>
            </ul>
        `;
    }

    document.getElementById("bmiValue").innerText =
        "Your BMI: " + bmi;

    document.getElementById("category").innerText =
        category;

    document.getElementById("bmiImage").src = image;
    document.getElementById("bmiImage").style.display = "block";

    document.getElementById("advice").innerText = advice;

    document.getElementById("tips").innerHTML = tips;
}
