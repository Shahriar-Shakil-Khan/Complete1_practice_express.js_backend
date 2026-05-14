import { Pool } from 'pg';
import config from ".";

//================= DB =================
export const pool = new Pool({
  connectionString: `${config.connection_str}`,
});
const initDB = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS students(
      id SERIAL PRIMARY KEY,
      role VARCHAR(50) NOT NULL,
      name VARCHAR(100) NOT NULL,
      age INT,
      email VARCHAR(150) UNIQUE NOT NULL,
      password TEXT NOT NULL,
      phone VARCHAR(15),
      country VARCHAR(100),
      department VARCHAR(100),
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS assignment(
      id SERIAL PRIMARY KEY,
      user_id INT REFERENCES student(id) ON DELETE CASCADE,
      title VARCHAR(200) NOT NULL,
      submission DATE,
      completed BOOLEAN DEFAULT false,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    )
  `);
};

export default initDB;