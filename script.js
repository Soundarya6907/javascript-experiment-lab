
// ============================================
// STUDENT RECORD EXPLORER
// JavaScript Experiment Lab
// Concepts: Functions, Arrays, Strings,
// Objects and File Handling
// ============================================


// 1. SAMPLE STUDENT DATA (ARRAY OF OBJECTS)

const sampleStudents = [
    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
    { id: 3, name: "Meena", subject: "Physics", mark: 76 },
    { id: 4, name: "Arjun", subject: "Chemistry", mark: 65 },
    { id: 5, name: "Priya", subject: "English", mark: 88 }
];

let students = sampleStudents.map(student => ({ ...student }));

let nextId = 6;


// 2. SELECT HTML ELEMENTS

const studentForm = document.getElementById("studentForm");
const studentName = document.getElementById("studentName");
const studentSubject = document.getElementById("studentSubject");
const studentMark = document.getElementById("studentMark");

const searchInput = document.getElementById("searchInput");
const studentTableBody = document.getElementById("studentTableBody");

const totalStudents = document.getElementById("totalStudents");
const averageMark = document.getElementById("averageMark");
const highestMark = document.getElementById("highestMark");

const exportBtn = document.getElementById("exportBtn");
const importFile = document.getElementById("importFile");
const resetBtn = document.getElementById("resetBtn");

const emptyMessage = document.getElementById("emptyMessage");
const message = document.getElementById("message");


// 3. FUNCTIONS - GRADE CALCULATION

function getGrade(mark) {

    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";

    return "Needs practice";
}


// 4. FUNCTION - CALCULATE AVERAGE

function calculateAverage() {

    if (students.length === 0) return 0;

    const total = students.reduce(
        (sum, student) => sum + student.mark,
        0
    );

    return (total / students.length).toFixed(2);
}


// 5. FUNCTION - FIND HIGHEST MARK

function findHighestMark() {

    if (students.length === 0) return 0;

    return Math.max(...students.map(student => student.mark));
}


// 6. FUNCTION - DISPLAY MESSAGE

function showMessage(text, isError = false) {

    message.textContent = text;

    message.classList.toggle("error", isError);
}


// 7. FUNCTION - CREATE TABLE CELL

function createCell(value) {

    const cell = document.createElement("td");

    cell.textContent = value;

    return cell;
}


// 8. FUNCTION - DISPLAY STUDENT RECORDS

function renderStudents() {

    studentTableBody.replaceChildren();

    const searchText = searchInput.value.trim().toLowerCase();

    const filteredStudents = students.filter(student => {

        return (
            student.name.toLowerCase().includes(searchText) ||
            student.subject.toLowerCase().includes(searchText)
        );

    });

    filteredStudents.forEach(student => {

        const row = document.createElement("tr");

        row.appendChild(createCell(student.id));
        row.appendChild(createCell(student.name));
        row.appendChild(createCell(student.subject));
        row.appendChild(createCell(student.mark));

        const gradeCell = document.createElement("td");
        const gradeBadge = document.createElement("span");

        gradeBadge.className = "grade";
        gradeBadge.textContent = getGrade(student.mark);

        gradeCell.appendChild(gradeBadge);
        row.appendChild(gradeCell);

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {

            deleteStudent(student.id);

        });

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        studentTableBody.appendChild(row);

    });

    emptyMessage.style.display =
        filteredStudents.length === 0 ? "block" : "none";

    if (students.length === 0) {
        emptyMessage.textContent = "No student records available.";
    } else if (filteredStudents.length === 0) {
        emptyMessage.textContent = "No matching records found.";
    } else {
        emptyMessage.textContent = "";
    }

    updateStatistics();
}


// 9. FUNCTION - UPDATE SUMMARY STATISTICS

function updateStatistics() {

    totalStudents.textContent = students.length;

    averageMark.textContent = calculateAverage();

    highestMark.textContent = findHighestMark();

}


// 10. FUNCTION - ADD NEW STUDENT

function addStudent(name, subject, mark) {

    const newStudent = {

        id: nextId++,

        name: name,

        subject: subject,

        mark: mark

    };

    students.push(newStudent);

    renderStudents();

}


// 11. FUNCTION - DELETE STUDENT

function deleteStudent(id) {

    students = students.filter(student => student.id !== id);

    renderStudents();

    showMessage("Student record deleted successfully.");

}


// 12. FORM SUBMISSION

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = studentName.value.trim();
    const subject = studentSubject.value.trim();
    const mark = Number(studentMark.value);

    if (!name || !subject) {

        showMessage("Please enter a valid name and subject.", true);

        return;

    }

    if (
        studentMark.value.trim() === "" ||
        !Number.isInteger(mark) ||
        mark < 0 ||
        mark > 100
    ) {

        showMessage("Mark must be a whole number between 0 and 100.", true);

        return;

    }

    addStudent(name, subject, mark);

    studentForm.reset();

    showMessage("Student added successfully!");

});


// 13. SEARCH STUDENTS

searchInput.addEventListener("input", function() {

    renderStudents();

});


// 14. EXPORT STUDENT DATA AS JSON

function exportStudents() {

    const jsonText = JSON.stringify(students, null, 2);

    const blob = new Blob(
        [jsonText],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const downloadLink = document.createElement("a");

    downloadLink.href = url;

    downloadLink.download = "student-records.json";

    document.body.appendChild(downloadLink);

    downloadLink.click();

    downloadLink.remove();

    URL.revokeObjectURL(url);

    showMessage("Student records exported successfully!");

}

exportBtn.addEventListener("click", exportStudents);


// 15. VALIDATE IMPORTED STUDENT DATA

function validateStudents(records) {

    if (!Array.isArray(records)) {
        return false;
    }

    if (records.length > 500) {
        return false;
    }

    const ids = new Set();

    return records.every(student => {

        if (
            student === null ||
            typeof student !== "object" ||
            Array.isArray(student)
        ) {
            return false;
        }

        const valid =
            Number.isSafeInteger(student.id) &&
            student.id > 0 &&
            typeof student.name === "string" &&
            student.name.trim().length > 0 &&
            student.name.trim().length <= 60 &&
            typeof student.subject === "string" &&
            student.subject.trim().length > 0 &&
            student.subject.trim().length <= 60 &&
            Number.isInteger(student.mark) &&
            student.mark >= 0 &&
            student.mark <= 100;

        if (!valid || ids.has(student.id)) {
            return false;
        }

        ids.add(student.id);

        return true;

    });

}


// 16. IMPORT STUDENT DATA FROM JSON FILE

async function importStudents(file) {

    try {

        if (!file) return;

        if (
            !file.name.toLowerCase().endsWith(".json") ||
            file.size > 1024 * 1024
        ) {

            throw new Error("Please select a JSON file under 1 MB.");

        }

        const text = await file.text();

        const records = JSON.parse(text);

        if (!validateStudents(records)) {

            throw new Error("Invalid student data. Please select a valid exported JSON file.");

        }

        students = records.map(student => ({

            id: student.id,

            name: student.name.trim(),

            subject: student.subject.trim(),

            mark: student.mark

        }));

        nextId = Math.max(
            0,
            ...students.map(student => student.id)
        ) + 1;

        searchInput.value = "";

        renderStudents();

        showMessage("Student records imported successfully!");

    } catch (error) {

        showMessage(error.message, true);

    } finally {

        importFile.value = "";

    }

}


// IMPORT FILE EVENT

importFile.addEventListener("change", function(event) {

    const file = event.target.files[0];

    importStudents(file);

});


// 17. RESET SAMPLE DATA

resetBtn.addEventListener("click", function() {

    const confirmed = window.confirm(
        "Are you sure you want to reset all records to sample data?"
    );

    if (!confirmed) return;

    students = sampleStudents.map(student => ({ ...student }));

    nextId = 6;

    searchInput.value = "";

    studentForm.reset();

    renderStudents();

    showMessage("Sample student data restored successfully!");

});


// 18. INITIAL APPLICATION DISPLAY

renderStudents();

console.log("Student Record Explorer initialized successfully.");

