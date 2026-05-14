import { pool } from "../../config/db";
import bcrypt from "bcryptjs";

const createUser = async (payload:Record<string, unknown>)=>{
  const { role, name, age, email, password, phone, country, department } = payload;

  const hashedPass =await bcrypt.hash(password as string, 10);
    const result = await pool.query(
        `INSERT INTO students(role, name, age, email, password, phone, country, department)
        VALUES($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *`,
        [role, name, age, email, hashedPass, phone, country, department]
        );

        return result;
}

const getUser = async ()=>{
     const result = await pool.query(`SELECT * FROM students`);
     return result;
}

const getSingleUser = async (id: string)=>{
    const result = await pool.query(
      `SELECT * FROM students WHERE id=$1`, [id]
    );
     return result;
}
        
const userUpdate = async(role:string, name:string, age:number, email:string, password:string, phone:string, country:string, department:string, id:string)=>{
    const hashedPass =await bcrypt.hash(password as string, 10);
    const result=await pool.query(
      `UPDATE students 
       SET role=$1, name=$2, age=$3, email=$4, password=$5, phone=$6, country=$7, department=$8
       WHERE id=$9
       RETURNING *`,
      [role, name, age, email, hashedPass, phone, country, department, id]
    );
    return result;
}

const userDelete = async(id:string)=>{
    const result = await pool.query(
      `DELETE FROM students WHERE id=$1`,
      [id]
    );
    return result;
}


export const studentServices ={
    createUser,
    getUser,
    getSingleUser, 
    userUpdate,
    userDelete
}