import mysql2 from "mysql2";
import { config } from "./config";
const pool = mysql2.createPool({
  host: config.DB_HOST,
  user: config.DB_USER,
  password: config.DB_PASSWORD,
  database: config.DB_NAME,
  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0,
});

export const db = pool.promise();
