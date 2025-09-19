import { LoginRequestBody, RegisterRequestBody } from "../../../types/auth";
declare const registerUser: import("express").RequestHandler<RegisterRequestBody, any, any, import("qs").ParsedQs, Record<string, any>>;
declare const loginUser: import("express").RequestHandler<LoginRequestBody, any, any, import("qs").ParsedQs, Record<string, any>>;
declare const currentUser: import("express").RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
export { registerUser, loginUser, currentUser };
