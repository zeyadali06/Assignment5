import express from "express"
import usersRouter from "./src/module/users/users.controller.js";
import { PORT } from "./src/config/config.js";
import postsRouter from "./src/module/posts/posts.controller.js";
import commentsRouter from "./src/module/comments/comments.controller.js";
import { DBSync, testDBConnection } from "./src/DB/connection.js";
import { globalErrorMiddleware } from "./src/middleware/error.middleware.js";
import usersModel from "./src/DB/model/users.model.js";
import postsModel from "./src/DB/model/posts.model.js";
import commentsModel from "./src/DB/model/comments.model.js";
import { } from "./src/DB/db.relation.js";



async function bootstrap() {
    const app = express()

    await testDBConnection();
    await DBSync();

    app.use(express.json());

    app.use("/users", usersRouter);
    app.use("/posts", postsRouter);
    app.use("/comments", commentsRouter);

    app.use(globalErrorMiddleware)

    app.listen(PORT, () => console.log(`Example app listening on port ${PORT}`));
}

bootstrap()