import { Request, Response } from "express";
import { assignmentServices } from "./assignment.service";

const createAssignment = async (req: Request, res: Response) => {
  const { user_id, title, submission, completed } = req.body;

  try {
    const result = await assignmentServices.assignmentCreate(user_id, title, submission, completed)

    res.status(201).json({
      success: true,
      message: "Assignments created successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const getAssignment = async (req: Request, res: Response) => {
  try {
    const result = await assignmentServices.getAssignment()

    res.status(200).json({
      success: true,
      message: "Assignments retrieved successfully",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const getSingleAssignment = async (req: Request, res: Response) => {
  try {
    const result = await assignmentServices.getSingleAssignment(req.params.id as string)

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Assignment fetched successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const updateAssignment = async (req: Request, res: Response) => {
  
  const { title, submission, completed } = req.body;

  try {
    const result = await assignmentServices.updateAssignment(title, submission, completed, req.params.id as string)

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Assignment updated successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}


const deleteAssignment = async (req: Request, res: Response) => {
  try {
    const result = await assignmentServices.deleteAssignment(req.params.id as string)

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Assignment deleted successfully",
      data: null,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

export const assignmentControllers ={
    createAssignment,
    getAssignment,
    getSingleAssignment,
    updateAssignment,
    deleteAssignment
}

