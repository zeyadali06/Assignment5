import { AggregateError, Op, ValidationError } from "sequelize";
import { badRequestException, unauthorizedException } from "../../common/exceptions/app.exceptions.js";
import commentsModel from "../../DB/model/comments.model.js";
import postsModel from "../../DB/model/posts.model.js";
import usersModel from "../../DB/model/users.model.js";

export async function createBulkOfComments(commentsData) {
    try {
        const { comments } = commentsData

        await Promise.all(
            comments.map(async ({ postId, userId }) => {
                const [post, user] = await Promise.all([
                    postsModel.findByPk(postId),
                    usersModel.findByPk(userId)
                ]);

                if (!post) {
                    throw badRequestException(`Wrong postId: ${postId}`);
                }

                if (!user) {
                    throw badRequestException(`Wrong userId: ${userId}`);
                }
            })
        );

        return await commentsModel.bulkCreate(comments, { validate: true })
    } catch (error) {
        if (error instanceof AggregateError) {
            throw badRequestException(error.errors[0].errors.errors[0].message);
        }

        throw error
    }
}

export async function updateCommentById(commentId, userId, commentContent) {
    try {
        const comment = await commentsModel.findByPk(commentId)

        if (!comment) {
            throw badRequestException("comment not found");
        }

        if (comment.userId !== userId) {
            throw unauthorizedException("You are not authorized to update this comment.")
        }

        comment.content = commentContent;

        return await comment.save();
    } catch (error) {
        if (error instanceof ValidationError) {
            throw badRequestException("Content cannot be empty");
        }

        throw error
    }
}

export async function findOrCreateComment(commentData) {
    try {
        const { postId, userId, content } = commentData

        const [comment, created] = await commentsModel.findOrCreate({
            where: { postId, userId, content },
            defaults: { postId, userId, content },
        });

        return [comment, created];
    } catch (error) {
        if (error instanceof ValidationError) {
            throw badRequestException("Comment Data is not Correct",
                {
                    errors: error.errors.map(err => err.message)
                }
            );
        }

        if (error instanceof Error && error.name === "SequelizeForeignKeyConstraintError") {
            const { fields } = error
            throw badRequestException(`Wrong ${fields[0]}`);
        }

        throw error
    }
}

export async function findCommentsByContentWord(word) {
    const comments = await commentsModel.findAll({
        where: {
            content: {
                [Op.substring]: word
            },
        },
    })

    if (comments.length !== 0) {
        return { count: comments.length, comments }
    }
}

export async function getLatest3Comments(postId) {
    const comments = await commentsModel.findAll({
        where: { postId },
        attributes: ["id", "content", "createdAt"],
        order: [["createdAt", "DESC"]],
        limit: 3,
    });

    if (comments.length !== 0) {
        return comments
    }
}

export async function getCommentById(commentId) {
    const comment = await commentsModel.findOne({
        where: {
            id: commentId
        },
        attributes: ["id", "content"],
        include: [
            {
                model: usersModel,
                attributes: ["id", "name", "email"],
            },
            {
                model: postsModel,
                attributes: ["id", "title", "content"]
            }
        ],
    })

    if (comment !== null || comment !== undefined) {
        return comment
    }
}
