const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let employees = [];

// GET all employees
app.get("/employees", (req, res) => {
    res.json(employees);
});

// POST add employee
app.post("/employees", (req, res) => {
    const employee = req.body;
    employees.push(employee);
    res.json({ message: "Employee added", employee });
});

const PORT = 5000;
app.listen(PORT, "0.0.0.0", () => {
    console.log("Server running on port ${PORT}");
});
