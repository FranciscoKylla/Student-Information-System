document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    // Get student information
    let studentId = document.getElementById("studentId").value;
    let fullName = document.getElementById("fullName").value;
    let course = document.getElementById("course").value;
    let yearLevel = document.getElementById("yearLevel").value;

    // Get enrollment information
    let subjectName = document.getElementById("subjectName").value;
    let enrollmentStatus = document.getElementById("enrollmentStatus").value;

    // Display student and enrollment information
    document.getElementById("output").innerHTML = `
        <table>
            <tr>
                <td colspan="2">STUDENT INFORMATION</td>
            </tr>
            <tr>
                <td>Student ID</td>
                <td>${studentId}</td>
            </tr>
            <tr>
                <td>Full Name</td>
                <td>${fullName}</td>
            </tr>
            <tr>
                <td>Course</td>
                <td>${course}</td>
            </tr>
            <tr>
                <td>Year Level</td>
                <td>${yearLevel}</td>
            </tr>
            <tr>
                <td colspan="2">ENROLLMENT INFORMATION</td>
            </tr>
            <tr>
                <td>Subject Name</td>
                <td>${subjectName}</td>
            </tr>
            <tr>
                <td>Enrollment Status</td>
                <td class="status">${enrollmentStatus}</td>
            </tr>
        </table>
    `;

});