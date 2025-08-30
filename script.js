function calculateBMI() {
  let height = document.getElementById("height").value;
  let weight = document.getElementById("weight").value;

  if (height <= 0 || weight <= 0) {
    alert("Please enter valid height and weight!");
    return;
  }

  // Convert cm to meters if needed
  if (height > 3) { 
    height = height / 100;
  }

  let bmi = weight / (height * height);
  bmi = bmi.toFixed(1);

  let category = "";
  if (bmi < 18.5) category = "Underweight";
  else if (bmi >= 18.5 && bmi <= 24.9) category = "Normal";
  else if (bmi >= 25 && bmi <= 29.9) category = "Overweight";
  else category = "Obese";

  document.getElementById("result").innerText = `Your BMI is ${bmi} — ${category}`;
}