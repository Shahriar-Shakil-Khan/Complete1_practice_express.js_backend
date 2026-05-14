import auth from "../../middleware/auth";
import logger from "../../middleware/logger";
import { studentControllers } from "./student.controller";
import express from 'express';
const router = express.Router();


//router.post("/vehicles",logger,auth("admin"), studentControllers.createUser);

router.post("/",logger,auth("admin"), studentControllers.createUser);

router.get("/", logger,auth("admin", "user"),studentControllers.getUser);

router.get("/:id" , studentControllers.getSingleUser);

router.put("/:id", studentControllers.userUpdate);

router.delete("/:id", studentControllers.userDelete);


export const userRoutes = router;