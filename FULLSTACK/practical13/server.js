const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Student = require('./models/student');

const app = express();

app.use(cors());
app.use(express.json());


// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)

.then(() => {

    console.log("MongoDB Connected Successfully");

    // Start Server
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });

})

.catch((err) => {
    console.log("MongoDB Connection Error:", err);
});


// 1. GET - Get All Students
app.get('/students', async (req, res) => {

    try {

        const students = await Student.find();

        res.status(200).json(students);

    }
    catch (err) {

        res.status(500).send("Error fetching students");

    }

});


// 2. GET - Get One Student
app.get('/students/:id', async (req, res) => {

    try {

        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).send("Student Not Found");
        }

        res.status(200).json(student);

    }
    catch (err) {

        res.status(500).send("Error fetching student");

    }

});


// 3. POST - Add Student
app.post('/students', async (req, res) => {

    try {

        const student = await Student.create({
            name: req.body.name,
            course: req.body.course,
            semester: req.body.semester
        });

        res.status(201).json({
            message: "Student added successfully",
            student: student
        });

    }
    catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Error adding student",
            error: err.message
        });

    }

});


// 4. PUT - Update Student
app.put('/students/:id', async (req, res) => {

    try {

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                course: req.body.course,
                semester: req.body.semester
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).send("Student Not Found");
        }

        res.status(200).json({
            message: "Student Updated Successfully",
            student: student
        });

    }
    catch (err) {

        console.log(err);

        res.status(500).send(err.message);

    }

});


// 5. DELETE - Delete Student
app.delete('/students/:id', async (req, res) => {

    try {

        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).send("Student Not Found");
        }

        res.status(200).json({
            message: "Student Deleted Successfully",
            student: student
        });

    }
    catch (err) {

        console.log(err);

        res.status(500).send("Error deleting student");

    }

});