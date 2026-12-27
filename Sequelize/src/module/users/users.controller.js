import { Router } from "express";
import {
    findUserByEmail,
    findUserById,
    signup,
    updateUserData
} from "./users.service.js";

const usersRouter = Router();

usersRouter.post("/signup", async (req, res, next) => {
    try {
        const result = await signup(req.body);

        return res.status(201).json({ message: "User added successfully." });
    } catch (error) {
        return res.status(error.cause.status).json({ message: error.message, extra: error.cause.extra })
    }

})

usersRouter.put("/:id", async (req, res, next) => {
    try {
        const result = await updateUserData(req.params.id, req.body);

        return res.status(201).json({ message: "User created or updated successfully." });
    } catch (error) {
        return res.status(error.cause.status).json({ message: error.message, extra: error.cause.extra })
    }
})

usersRouter.get("/by-email", async (req, res, next) => {
    try {
        const result = await findUserByEmail(req.query.email);

        return res.status(201).json(result);
    } catch (error) {
        return res.status(error.cause.status).json({ message: error.message, extra: error.cause.extra })
    }
})

usersRouter.get("/:id", async (req, res, next) => {
    try {
        const result = await findUserById(req.params.id);

        return res.status(201).json(result);
    } catch (error) {
        return res.status(error.cause.status).json({ message: error.message, extra: error.cause.extra })
    }
})

export default usersRouter