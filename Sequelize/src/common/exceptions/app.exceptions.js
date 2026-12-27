export function notFoundException(message = "Not Found", extra) {
    return new Error(message, {
        cause: {
            status: 404,
            extra,
        },
    });
}

export function badRequestException(message = "Bad Request", extra) {
    return new Error(message, {
        cause: {
            status: 400,
            extra,
        },
    });
}

export function unauthorizedException(message = "Unauthorized", extra) {
    return new Error(message, {
        cause: {
            status: 401,
            extra,
        },
    });
}

export function forbiddenException(message = "Forbidden", extra) {
    return new Error(message, {
        cause: {
            status: 403,
            extra,
        },
    });
}

export function conflictException(message = "Conflict", extra) {
    return new Error(message, {
        cause: {
            status: 409,
            extra,
        },
    });
}

export function internalServerException(message = "Internal Server Error", extra) {
    return new Error(message, {
        cause: {
            status: 500,
            extra,
        },
    });
}