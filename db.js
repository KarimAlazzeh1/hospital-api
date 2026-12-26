import pg from "pg";

const db = new pg.Pool({
    user: "postgres",
    host: "localhost",
    database: "hospital",
    password: process.env.DB_PASSWORD,
    port: 5432
});

export default db;