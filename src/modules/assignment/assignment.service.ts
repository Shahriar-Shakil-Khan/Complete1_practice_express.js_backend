import { pool } from "../../config/db";

const assignmentCreate = async(user_id:number, title:string, submission:string, completed:boolean)=>{
    const result = await pool.query(
          `INSERT INTO assignment(user_id, title, submission, completed)
           VALUES($1, $2, $3, $4)
           RETURNING *`,
          [user_id, title, submission, completed]
        );
        return result;

}

const getAssignment =async()=>{
    const result = await pool.query(`SELECT * FROM assignment`);
    return result;
}

const getSingleAssignment =async(id:string)=>{
    const result = await pool.query(
      `SELECT * FROM assignment WHERE id=$1`,
      [id]
    );
     return result;
}


const updateAssignment = async(title:string, submission:string, completed:boolean, id:string)=>{
    
    const result = await pool.query(
      `UPDATE assignment 
       SET title=$1, submission=$2, completed=$3
       WHERE id=$4
       RETURNING *`,
      [title, submission, completed, id]
    );
    return result;
}


const deleteAssignment = async(id:string)=>{
    const result = await pool.query(
      `DELETE FROM assignment WHERE id=$1`,
      [id]
    );
    return result;
}


export const assignmentServices = {
    assignmentCreate,
    getAssignment,
    getSingleAssignment,
    updateAssignment,
    deleteAssignment,
}