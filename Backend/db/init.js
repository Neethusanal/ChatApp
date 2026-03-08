const pool = require("./db");
 const createTables=async()=>{
    try{
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users( 
            id SERIAL PRIMARY KEY,
            Phone_number VARCHAR(15) UNIQUE NOT NULL,
            name VARCHAR(30),
            created_at TIMESTAMP DEFAULT NOW()
            )`
        )
        console.log("Users table created successfully");
    process.exit(0); // exit after creating tables
  } catch (err) {
    console.error("Error creating tables:", err);
    process.exit(1);
  }
    }
 createTables()
