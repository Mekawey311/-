
const PASS_MARK = 50;
const MIN_ATTENDANCE = 75;


function getGradeLetter(average) {

    if (average >= 95) return "A+";
    if (average >= 90) return "A";
    if (average >= 85) return "B+";
    if (average >= 80) return "B";
    if (average >= 70) return "C";
    if (average >= 60) return "D";
    if (average >= 50) return "E";

    return "F";
}


function getFinalResult(average, attendance) {

    if (average >= PASS_MARK &&
        attendance >= MIN_ATTENDANCE) {

        return "ناجح (Pass)";
    }

    return "يحتاج مراجعة (Needs Review)";
}


document.getElementById("analyzeBtn")
.addEventListener("click", function() {

    const rawGrades = [
        document.getElementById("grade1").value.trim(),
        document.getElementById("grade2").value.trim(),
        document.getElementById("grade3").value.trim(),
        document.getElementById("grade4").value.trim()
    ];

    const rawAtt = document.getElementById("attendance").value.trim();

    const reportBox = document.getElementById("reportBox");

    
    if (rawGrades.some(g => g === "") || rawAtt === "") {

        reportBox.style.display = "block";
        reportBox.innerHTML = "Error: Please enter all grades.";
        return;
    }

    
    const grades = rawGrades.map(Number);
    const attendance = Number(rawAtt);

    
    if (
        grades.some(g => !Number.isFinite(g) || g < 0 || g > 100) ||
        !Number.isFinite(attendance) ||
        attendance < 0 ||
        attendance > 100
    ) {
        reportBox.style.display = "block";
        reportBox.innerHTML = "Error: Enter values between 0 and 100.";
        return;
    }

    
    let total = 0;

    for (let i = 0; i < grades.length; i++) {
        total += grades[i];
    }

    
    const average = total / grades.length;

    const letter = getGradeLetter(average);

    const result = getFinalResult(average, attendance);

    
    reportBox.style.display = "block";

    reportBox.innerHTML = `
        <h3>تقرير الطالب: Mekawey</h3>

        <p>الاسم: محمود محمد مكاوي</p>

        <p>إجمالي الدرجات: <strong>${total}</strong></p>

        <p>المتوسط: <strong>${average.toFixed(1)}</strong></p>

        <p>التقدير: <strong>${letter}</strong></p>

        <p>نسبة الحضور: <strong>${attendance}%</strong></p>

        <p>الحالة: <strong>${result}</strong></p>
    `;

});