import { Request, Response, NextFunction} from "express";

export const checkApiKey = (
    req: Request,
    res: Response,
    next: NextFunction,

) => {
    
    const apiKey = req.headers["x-api-key"];

    if (apiKey !== "12345") {

        return res.status(401).send("401 Unauthorized");
    }

    next();
};
