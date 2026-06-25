const errorMiddleware = (err, req, res, next) => {
    console.log('here is an error middleware');
    
    // If the status code is still 200 (default), change it to 500. Otherwise use the set error code.
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    
    res.status(statusCode);
    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === "development" ? err.stack : null
    });
};

module.exports = errorMiddleware;