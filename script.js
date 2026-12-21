
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

let editRow = null;

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const studentId = document.getElementById("studentId").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;

    if (editRow === null) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${name}</td>
            <td>${studentId}</td>
            <td>${email}</td>
            <td>${course}</td>
            <td>
                <button type="button" onclick="editStudent(this)">Edit</button>
                <button type="button" onclick="deleteStudent(this)">Delete</button>
            </td>
        `;

        studentList.appendChild(row);

    } else {

        editRow.cells[0].innerText = name;
        editRow.cells[1].innerText = studentId;
        editRow.cells[2].innerText = email;
        editRow.cells[3].innerText = course;

        editRow = null;
    }

    studentForm.reset();
});

function editStudent(button) {

    editRow = button.closest("tr");

    document.getElementById("name").value = editRow.cells[0].innerText;

    document.getElementById("studentId").value = editRow.cells[1].innerText;

    document.getElementById("email").value = editRow.cells[2].innerText;

    document.getElementById("course").value = editRow.cells[3].innerText;

}
function deleteStudent(button) {
    let confirmDelete = confirm("Are you sure you want to delete this student?");

    if (confirmDelete) {
        button.closest("tr").remove();
    }
}
document.getElementById("searchInput").addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const rows = studentList.getElementsByTagName("tr");

    for (let row of rows) {

        const name = row.cells[0].innerText.toLowerCase();
        const studentId = row.cells[1].innerText.toLowerCase();

        if (name.includes(searchValue) || studentId.includes(searchValue)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    }
});