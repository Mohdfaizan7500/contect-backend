const { constants } = require("../constants");

const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode || 500;

    res.status(statusCode);

    switch (statusCode) {
        case constants.NOT_FOUND:
            res.json({
                title: "Not Found",
                message: err.message,
            });
            break;

        case constants.BAD_REQUEST:
            res.json({
                title: "Bad Request",
                message: err.message,
            });
            break;

        case constants.UNAUTHORIZED:
            res.json({
                title: "Unauthorized",
                message: err.message,
            });
            break;

        case constants.SERVER_ERROR:
            res.json({
                title: "Server Error",
                message: err.message,
            });
            break;

        default:
            res.json({
                title: "Error",
                message: err.message,
            });
            break;
    }
};

module.exports = errorHandler;
