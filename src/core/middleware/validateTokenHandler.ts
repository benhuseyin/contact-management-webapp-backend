import { Response, Request, NextFunction } from "express";
import asyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";
import { AuthenticatedRequest, User } from "../../types/auth";

interface TokenPayload {
    user: User;
}

const validateToken = asyncHandler(async (req: Request,
    res: Response,
    next: NextFunction) => {

    let token: string | undefined;
    let authHeader = (req.headers.Authorization as string) || (req.headers.authorization as string);

    if (authHeader && authHeader.startsWith("Bearer")) {
        token = authHeader.split(" ")[1];

        if (!token) {
            res.status(401);
            throw new Error("User is not authorized");
        }

        jwt.verify(token, process.env.ACCESS_TOKEN_SECRET as string, (err, decoded) => {
            if (err || !decoded) {
                res.status(401);
                throw new Error("User is not authorized");
            }

            (req as AuthenticatedRequest).user = (decoded as TokenPayload).user;
            next();
        });

        if (!token) {
            res.status(401);
            throw new Error("User is not authorized or token is missing");
        }
    }
})

export default validateToken;
