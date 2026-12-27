export function globalErrorMiddleware(err, req, res, next) {
    console.log(err);

    res
        .status(err.cause?.status || 500)
        .json({
            error: err.message,
            stack: err.stack,
            cause: err.cause,
        })
}