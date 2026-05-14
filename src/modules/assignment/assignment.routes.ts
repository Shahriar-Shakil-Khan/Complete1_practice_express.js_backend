
import express from 'express';
import { assignmentControllers } from './assignment.controller';
const router = express.Router();

router.post("/", assignmentControllers.createAssignment);

router.get("/", assignmentControllers.getAssignment);

router.get("/:id" , assignmentControllers.getSingleAssignment);

router.put("/:id", assignmentControllers.updateAssignment);

router.delete("/:id", assignmentControllers.deleteAssignment);

export const assignmentRoutes = router;