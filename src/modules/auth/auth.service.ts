import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import { pool } from "../../config/db";
import config from "../../config";


const loginUser = async(email:string, password:string)=>{
    const result = await pool.query(`SELECT *FROM students where email=$1`,[email]);
    if(result.rows.length===0){
        return null;
    }
    const student = result.rows[0];
    const match = await bcrypt.compare(password, student.password)

    if(!match){
        return false;
    }


    const token = jwt.sign(
    { name: student.name, email: student.email, role:student.role },config.jwtSecret as string,
    {
        expiresIn: "7d",
    });
    
    return{token , student}

}

export const authServices = {
    loginUser
}