const studentForm = document.getElementById("studentForm");
const subjectCountForm = document.getElementById("subjectCountForm");
const subjectsForm = document.getElementById("subjectsForm");
const marksForm = document.getElementById("marksForm");

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const step3 = document.getElementById("step3");

const subjectsContainer = document.getElementById("subjectsContainer");
const marksTableBody = document.getElementById("marksTableBody");

const resultSection = document.getElementById("resultSection");
const resultTable = document.getElementById("resultTable");

let studentData = {};
let subjects = [];

/* STEP 1 */

studentForm.addEventListener("submit", (e) => {
    e.preventDefault();

    studentData = {
        name: document.getElementById("name").value,
        roll: document.getElementById("roll").value,
        semester: document.getElementById("semester").value,
        year: document.getElementById("year").value
    };

    step1.classList.add("hidden");
    step2.classList.remove("hidden");
});

/* STEP 2 */

subjectCountForm.addEventListener("submit", (e) => {
    e.preventDefault();

    subjectsContainer.innerHTML = "";

    const count = Number(
        document.getElementById("subjectCount").value
    );

    for (let i = 1; i <= count; i++) {
        const input = document.createElement("input");

        input.type = "text";
        input.placeholder = `Subject ${i} Name`;
        input.required = true;
        input.classList.add("subject-input");

        subjectsContainer.appendChild(input);
    }

    subjectsForm.classList.remove("hidden");
});

subjectsForm.addEventListener("submit", (e) => {
    e.preventDefault();

    subjects = [];

    const inputs =
        subjectsContainer.querySelectorAll("input");

    inputs.forEach((input) => {
        subjects.push(input.value);
    });

    marksTableBody.innerHTML = "";

    subjects.forEach((subject) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${subject}</td>
            <td>
                <input
                    type="number"
                    min="0"
                    max="100"
                    required
                >
            </td>
        `;

        marksTableBody.appendChild(row);
    });

    step2.classList.add("hidden");
    step3.classList.remove("hidden");
});

/* GRADE FUNCTION */

function getGrade(mark) {
    if (mark > 85) {
        return { grade: "A+", gpa: 4.0 };
    }
    else if (mark >= 85) {
        return { grade: "A", gpa: 4.0 };
    }
    else if (mark >= 80) {
        return { grade: "A-", gpa: 3.55 };
    }
    else if (mark >= 75) {
        return { grade: "B+", gpa: 3.09 };
    }
    else if (mark >= 70) {
        return { grade: "B", gpa: 2.64 };
    }
    else if (mark >= 65) {
        return { grade: "B-", gpa: 2.3 };
    }
    else if (mark >= 60) {
        return { grade: "C+", gpa: 2.0 };
    }
    else if (mark >= 55) {
        return { grade: "C", gpa: 1.5 };
    }
    else if (mark >= 50) {
        return { grade: "D", gpa: 1.0 };
    }
    else {
        return { grade: "F", gpa: 0 };
    }
}

/* FINAL RESULT */

marksForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const marksInputs =
        marksTableBody.querySelectorAll("input");

    let totalGPA = 0;

    resultTable.innerHTML = "";

    marksInputs.forEach((input, index) => {
        const mark = Number(input.value);

        const result = getGrade(mark);

        totalGPA += result.gpa;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${subjects[index]}</td>
            <td>${mark}</td>
            <td>${result.grade}</td>
            <td>${result.gpa}</td>
        `;

        resultTable.appendChild(row);
    });

    const cgpa = (
        totalGPA / subjects.length
    ).toFixed(2);

    document.getElementById("studentInfo").innerHTML = `
        <div class="student-info">
            <strong>Name:</strong> ${studentData.name}<br>
            <strong>Roll No:</strong> ${studentData.roll}<br>
            <strong>Semester:</strong> ${studentData.semester}<br>
            <strong>Year:</strong> ${studentData.year}
        </div>
    `;

    document.getElementById(
        "cgpa"
    ).textContent = `Final CGPA: ${cgpa}`;

    step3.classList.add("hidden");
    resultSection.classList.remove("hidden");
});