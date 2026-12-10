
const express = require("express");
const path = require("path");

const app = express();

// Middleware to read JSON data
app.use(express.json());

// Connect frontend (public folder) with backend
app.use(express.static(path.join(__dirname, "public")));

// Student data
let students = [
    { id: 1, name: "Charan", age: 21 },
    { id: 2, name: "Rahul", age: 22 }
];

// 1. GET - Get all students
app.get("/students", (req, res) => {
    res.json(students);
});

// 2. POST - Add a new student
app.post("/students", (req, res) => {
    const newStudent = req.body;

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// 3. GET - Get one student by ID
app.get("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

// 4. PUT - Update student details
app.put("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name;
    student.age = req.body.age;

    res.json({
        message: "Student updated successfully",
        student: student
    });
});

// 5. DELETE - Delete a student
app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const studentIndex = students.findIndex(s => s.id === id);

    if (studentIndex === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(studentIndex, 1);

    res.json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
