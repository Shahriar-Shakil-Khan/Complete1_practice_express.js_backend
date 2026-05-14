import { Request, Response } from "express";
import { pool } from "../../config/db";
import { studentServices } from "./student.service";

const createUser = async (req: Request, res: Response) => {

  try {
    const result = await studentServices.createUser(req.body)

    res.status(201).json({
      success: true,
      message: "User created successfully",
      //data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const getUser = async (req: Request, res: Response) => {
    
  try {
   
    const result = await studentServices.getUser()

    res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const getSingleUser = async (req: Request, res: Response) => {
  try {
    const result = await studentServices.getSingleUser(req.params.id as string)

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const userUpdate = async (req: Request, res: Response) => {
  const { role, name, age, email, password, phone, country, department } = req.body;

  try {
    const result = await studentServices.userUpdate(role, name, age, email, password, phone, country, department, req.params.id as string)
    

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      //data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const userDelete = async (req: Request, res: Response) => {
  try {
    const result = await studentServices.userDelete(req.params.id as string)
    
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: null,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

export const studentControllers = {
   createUser,
   getUser,
   getSingleUser,
   userUpdate,
   userDelete

}