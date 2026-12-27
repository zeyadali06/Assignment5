import { Router } from "express";
import {
    createNewPost,
    deletePostById,
    getAllPostsWithCommentsCount,
    getAllPostsWithUserDetails
} from "./posts.service.js";

const postsRouter = Router();

postsRouter.post("/", async (req, res, next) => {
    try {
        const result = await createNewPost(req.body);

        return res.status(201).json({ message: "Post created successfully." });
    } catch (error) {
        return res.status(error.cause.status).json({ message: error.message, extra: error.cause.extra })
    }
})

postsRouter.delete("/:id", async (req, res, next) => {
    try {
        const result = await deletePostById(req.params.id, req.body.userId);

        return res.status(201).json({ message: "Post deleted" });
    } catch (error) {
        return res.status(error.cause.status).json({ message: error.message, extra: error.cause.extra })
    }
})

postsRouter.get("/details", async (req, res, next) => {
    try {
        const result = await getAllPostsWithUserDetails();

        return res.status(201).json(result);
    } catch (error) {
        return res.status(error.cause.status).json({ message: error.message, extra: error.cause.extra })
    }
})

postsRouter.get("/comment-count", async (req, res, next) => {
    try {
        const result = await getAllPostsWithCommentsCount();

        return res.status(201).json(result);
    } catch (error) {
        return res.status(error.cause.status).json({ message: error.message, extra: error.cause.extra })
    }
})

export default postsRouter