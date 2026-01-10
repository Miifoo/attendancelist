// lib/db.ts
import mysql from "mysql2/promise";

const connection = mysql.createPool({
  host: "localhost",
  user: "root", 
  password: "",      
  database: "als",
});

export default connection;
