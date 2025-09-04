let students = [];
let attendanceData = [];

// Add student from form inputs
function addStudentForm() {
    const rollNo = document.getElementById("rollInput").value.trim();
    const name = document.getElementById("nameInput").value.trim();

    if (!rollNo || !name) {
        alert("Please enter both Roll No and Name!");
        return;
    }

    students.push({ roll: rollNo, name: name });
    renderStudentTable();

    // clear form
    document.getElementById("rollInput").value = "";
    document.getElementById("nameInput").value = "";
}

// Render student list with dropdowns
function renderStudentTable() {
    const tbody = document.getElementById("studentTableBody");
    tbody.innerHTML = "";

    students.forEach((student, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.roll}</td>
            <td>${student.name}</td>
            <td>
                <select id="status-${index}">
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                </select>
            </td>
            <td><button onclick="removeStudent(${index})">❌ Remove</button></td>
        `;

        tbody.appendChild(row);
    });
}

// Remove student
function removeStudent(index) {
    students.splice(index, 1);
    renderStudentTable();
}

// Save attendance for selected date
function saveAttendance() {
    const dateInput = document.getElementById("dateInput").value;
    if (!dateInput) {
        alert("Please select a date first!");
        return;
    }

    students.forEach((student, index) => {
        const status = document.getElementById(`status-${index}`).value;
        attendanceData.push({
            roll: student.roll,
            name: student.name,
            date: dateInput,
            status: status
        });
    });

    alert("Attendance saved!");
}

// Download CSV file
function downloadCSV() {
    if (attendanceData.length === 0) {
        alert("No attendance data to export!");
        return;
    }

    let csvContent = "Roll No,Name,Date,Status\n";
    attendanceData.forEach(row => {
        // ensure ISO format date
        let dateStr = new Date(row.date).toISOString().split("T")[0];
        csvContent += `${row.roll},${row.name},${dateStr},${row.status}\n`;
    });

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "attendance_report.csv";
    link.click();
}

// Filter attendance by date (dd-mm-yyyy)
function filterByDate() {
    const filterDate = document.getElementById("filterDate").value.trim();
    if (!filterDate) {
        alert("Please enter a date in dd-mm-yyyy format!");
        return;
    }

    // convert filter date to ISO for comparison
    const [day, month, year] = filterDate.split("-");
    const formatted = `${year}-${month}-${day}`;

    const filtered = attendanceData.filter(row => row.date === formatted);

    const reportDiv = document.getElementById("attendanceReport");
    if (filtered.length === 0) {
        reportDiv.innerHTML = `<p>No records found for ${filterDate}</p>`;
        return;
    }

    let reportHTML = "<h3>Attendance Report</h3><table border='1'><tr><th>Roll No</th><th>Name</th><th>Status</th></tr>";
    filtered.forEach(r => {
        reportHTML += `<tr><td>${r.roll}</td><td>${r.name}</td><td>${r.status}</td></tr>`;
    });
    reportHTML += "</table>";

    reportDiv.innerHTML = reportHTML;
}
