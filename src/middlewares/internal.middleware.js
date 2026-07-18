const internalMiddleware = (req, res, next) => {

    console.log("Session sync middleware start...");

    const apiKey = req.header("x-api-key");

    if (!apiKey) {
        return res.status(401).json({
            success: false,
            message: "API Key Missing"
        });
    }

    if (apiKey !== process.env.INTERNAL_API_KEY) {
        return res.status(401).json({
            success: false,
            message: "Invalid API Key"
        });
    }

    next();

};

export default internalMiddleware;
// jk