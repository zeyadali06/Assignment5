import { badRequestException, forbiddenException, notFoundException } from "../../common/exceptions/app.exceptions.js"
import postsModel from "../../DB/model/posts.model.js"
import { ForeignKeyConstraintError, Sequelize, ValidationError } from "sequelize"
import usersModel from "../../DB/model/users.model.js"
import commentsModel from "../../DB/model/comments.model.js"

export async function createNewPost(postData) {
    try {
        const newPost = postsModel.build(postData)

        await newPost.save()

        return newPost
    } catch (error) {
        if (error instanceof ForeignKeyConstraintError) {
            throw badRequestException("Invalid userId: User does not exist");
        }

        if (error instanceof ValidationError) {
            throw badRequestException("Post Data is not Correct",
                {
                    errors: error.errors.map(err => err.message)
                }
            );
        }
    }
}

export async function deletePostById(postId, userId) {
    const post = await postsModel.findByPk(postId);

    if (!post) {
        throw notFoundException("Post not found")
    }

    if (post.userId !== Number(userId)) {
        throw forbiddenException("You are not authorized to delete this post.")
    }

    await post.destroy()
}

export async function getAllPostsWithUserDetails() {
    return await postsModel.findAll({
        attributes: ["id", "title"],
        include: [
            {
                model: usersModel,
                attributes: ["id", "name"]
            },
            {
                model: commentsModel,
                attributes: ["id", "content"]
            }
        ]
    });
}

export async function getAllPostsWithCommentsCount() {
    return await postsModel.findAll({
        attributes: [
            "id",
            "title",
            [Sequelize.fn("COUNT", Sequelize.col("comments.id")), "commentCount"]
        ],
        include: [
            {
                model: commentsModel,
                attributes: [],
                required: false,
            }
        ],
        group: ["posts.id"],
    })
}