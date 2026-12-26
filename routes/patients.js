import express from "express";
import db from "../db.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const result = await db.query("SELECT * FROM patients");
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const { name, age, department } = req.body;

        const result = await db.query(
            "INSERT INTO patients (patientname, age, department) VALUES ($1, $2, $3) RETURNING *",
            [name, Number(age), department]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        await db.query(
            "DELETE FROM patients WHERE id = $1",
            [req.params.id]
        );

        res.json({ message: "Patient deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;