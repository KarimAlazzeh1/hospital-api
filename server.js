import express from "express";
import cors from "cors";
import db from "./db.js";
import patientRoutes from "./routes/patients.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hospital API is running");
});

app.use("/api/patients", patientRoutes);

try {
    await db.query("SELECT 1");
    console.log("Connected to PostgreSQL");
} catch (err) {
    console.log("Database connection failed:", err.message);
}

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});