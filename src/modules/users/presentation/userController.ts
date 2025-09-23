import { Request, Response } from "express";
import asyncHandler from "express-async-handler"
import bcrypt from "bcrypt"
import User from "../infrastructure/userModel"
import jwt from "jsonwebtoken"
import { CurrentUserRequestBody, CurrentUserResponseBody, LoginRequestBody, LoginResponseBody, RegisterRequestBody, RegisterResponseBody } from "../../../types/auth"


//@desc Register a user
//@route POST /api/users/register
//@access public
const registerUser = asyncHandler(async (req: Request<RegisterRequestBody>, res: Response<RegisterResponseBody>) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        res.status(400);
        throw new Error("All fields are mandatory");
    }

    const userAvailable = await User.findOne({ email });
    const isUsernameTaken = await User.findOne({ username });

    if (userAvailable) {
        res.status(400);
        throw new Error("User already registered!");
    }

    if (isUsernameTaken) {
        res.status(400);
        throw new Error("User name already taken!");
    }

    //Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        username,
        email,
        password: hashedPassword,
    })

    if (user) {
        res.status(201).json({ _id: user.id, email: user.email });
    } else {
        res.status(400);
        throw new Error("User data is not valid.");
    }
})

//@desc Login user
//@route POST /api/users/login
//@access public
const loginUser = asyncHandler(async (req: Request<LoginRequestBody>, res: Response<LoginResponseBody>) => {

    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400);
        throw new Error("All fields are mandatory");
    }

    const user = await User.findOne({ email });

    //compare password with hashedpassword
    if (user && (await bcrypt.compare(password, user.password))) {
        const accessToken = jwt.sign({
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
            }
        }, process.env.ACCESS_TOKEN_SECRET as string,
            { expiresIn: "15m" }
        )
        res.status(200).json({ accessToken })
    } else {
        res.status(401)
        throw new Error("Email or password is not valid")
    }
})

//@desc Current user
//@route GET /api/users/current
//@access private
const currentUser = asyncHandler(
    async (req: CurrentUserRequestBody, res: Response<CurrentUserResponseBody>) => {
        if (!req.user) {
            res.status(401);
            throw new Error("Not authorized");
        }

        res.json({ user: req.user });
    }
);


export { registerUser, loginUser, currentUser };
