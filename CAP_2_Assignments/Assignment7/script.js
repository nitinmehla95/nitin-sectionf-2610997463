let students = [
    { id: 1, name: "Aarav", marks: 85, attendance: 92 },
    { id: 2, name: "Priya", marks: 72, attendance: 88 },
    { id: 3, name: "Rohan", marks: 58, attendance: 75 },
    { id: 4, name: "Sneha", marks: 90, attendance: 95 },
    { id: 5, name: "Vikash", marks: 45, attendance: 65 }
];

function runAll() {
    let output = "";

    function addLine(text) {
        console.log(text);
        output += text + "\n";
    }

    addLine("All students: " + JSON.stringify(students));

    let studentWithIdThree = students.find(function(student) {
        return student.id === 3;
    });
    addLine("Student with ID 3: " + JSON.stringify(studentWithIdThree));

    let names = students.map(function(student) {
        return student.name;
    });
    addLine("Names: " + names.join(", "));

    let studentsWithHighMarks = students.filter(function(student) {
        return student.marks >= 60;
    });
    addLine("Marks 60 or above: " + JSON.stringify(studentsWithHighMarks));

    students.forEach(function(student) {
        addLine("forEach - " + student.name + ": " + student.marks);
    });

    let totalMarks = students.reduce(function(total, student) {
        return total + student.marks;
    }, 0);

    addLine("Total marks: " + totalMarks);
    addLine("Average marks: " + totalMarks / students.length);

    document.getElementById("output").innerText = output;
}
