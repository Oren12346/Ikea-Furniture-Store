import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

// Reads required environment variables and stops the app if one is missing.
function getEnvVariable(key: string): string {
    const value = process.env[key];

    if (value === undefined) {
        throw new Error(`Missing environment variable: ${key}`);
    }

    return value;
}

// A connection pool is reused by all database queries.
const pool = mysql.createPool({
    host: getEnvVariable("DB_HOST"),
    user: getEnvVariable("DB_USER"),
    password: getEnvVariable("DB_PASSWORD"),
    database: getEnvVariable("DB_NAME"),
    port: Number(getEnvVariable("DB_PORT"))
});

// Generic query helper used by the service layer.
async function execute(sql: string, params?: any[]) {
    const [result] = await pool.execute(sql, params);
    return result;
}

export default {
    execute
};