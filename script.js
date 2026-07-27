let calculateBtn = document.getElementById("calculateBtn");
let resetBtn = document.getElementById("resetBtn");
calculateBtn.onclick = function() {
    let totalClasses = document.getElementById("totalClasses").value;
    let classesAttended = document.getElementById("classesAttended").value;
    let attendancePercentage = (classesAttended / totalClasses) * 100;
    document.getElementById("result").innerText = "Attendance Percentage: " + attendancePercentage.toFixed(2) + "%";
};
resetBtn.onclick = function() { 
    document.getElementById("studentName").value = "";
    document.getElementById("totalClasses").value = "";
    document.getElementById("classesAttended").value = "";
    document.getElementById("result").innerText = "";
};