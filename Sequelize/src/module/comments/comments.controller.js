import { Router } from "express";
import {
    createBulkOfComments,
    findCommentsByContentWord,
    findOrCreateComment,
    getCommentById,
    getLatest3Comments,
    updateCommentById
} from "./comments.service.js";

const commentsRouter = Router();

commentsRouter.post("/", async (req, res, next) => {
    try {
        const result = await createBulkOfComments(req.body);

        return res.status(201).json({ message: "comments created" });
    } catch (error) {
        return res.status(error.cause.status).json({ message: error.message, extra: error.cause.extra })
    }
})

commentsRouter.patch("/:id", async (req, res, next) => {
    try {
        const result = await updateCommentById(req.params.id, req.body.userId, req.body.content);

        return res.status(201).json({ message: "comment updated" });
    } catch (error) {
        return res.status(error.cause.status).json({ message: error.message, extra: error.cause.extra })
    }
})

commentsRouter.post("/find-or-create", async (req, res, next) => {
    try {
        const [comment, created] = await findOrCreateComment(req.body);

        return res.status(201).json({ comment, created });
    } catch (error) {
        return res.status(error.cause.status).json({ message: error.message, extra: error.cause.extra })
    }
})

commentsRouter.get("/search", async (req, res, next) => {
    try {
        const result = await findCommentsByContentWord(req.query.word);

        return res.status(201).json(result || { message: "no comments found" });
    } catch (error) {
        return res.status(error.cause.status).json({ message: error.message, extra: error.cause.extra })
    }
})

commentsRouter.get("/newest/:id", async (req, res, next) => {
    try {
        const result = await getLatest3Comments(req.params.id);

        return res.status(201).json(result || { message: "no comments found" });
    } catch (error) {
        return res.status(error.cause.status).json({ message: error.message, extra: error.cause.extra })
    }
})

commentsRouter.get("/details/:id", async (req, res, next) => {
    try {
        const result = await getCommentById(req.params.id);

        return res.status(201).json(result || { message: "no comment found" });
    } catch (error) {
        return res.status(error.cause.status).json({ message: error.message, extra: error.cause.extra })
    }
})

export default commentsRouter