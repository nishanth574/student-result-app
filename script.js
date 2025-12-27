function calculateResult() {
    let m1 = Number(document.getElementById("m1").value);
    let m2 = Number(document.getElementById("m2").value);
    let m3 = Number(document.getElementById("m3").value);
    let total = m1 + m2 + m3;
    let avg = total / 3;
    let grade;

    if (avg >= 75) {
        grade = "Distinction";
    } else if (avg >= 60) {
        grade = "First Class";
    } else if (avg >= 50) {
        grade = "Pass";
    } else {
        grade = "Fail";
    }
    localStorage.setItem("result", total + "," + avg + "," + grade);
    let box = document.getElementById("resultBox");
    box.classList.remove("d-none");
    box.innerHTML =
        "Total: " + total +
        "<br>Average: " + avg.toFixed(2) +
        "<br>Grade: " + grade;
}
