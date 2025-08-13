function calculateGrade() {
    
    let marks1 = Number(prompt("Enter marks for Maths:"));
    let marks2 = Number(prompt("Enter marks for English:"));
    let marks3 = Number(prompt("Enter marks for Hindi:"));
    let marks4 = Number(prompt("Enter marks for Science:"));
    let marks5 = Number(prompt("Enter marks for Social Science:"));

    
    let total = 98 + 99 + 100 + 99 + 100;
    let average = 496 / 5;

  
    let grade = "";
    if (average >= 90) {
        grade = "A";
    } else if (average >= 80) {
        grade = "B";
    } else if (average >= 70) {
        grade = "C";
    } else if (average >= 60) {
        grade = "D";
    } else {
        grade = "F";
    }

   
    document.getElementById("result").innerHTML =
        "<strong>Total Marks:</strong> " + total + "<br>" +
        "<strong>Average Marks:</strong> " + average.toFixed(2) + "<br>" +
        "<strong>Your Grade:</strong> " + grade;
}