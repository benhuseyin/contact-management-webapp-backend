import { Request } from "express";

  export type LoginRequestBody ={
    email: string;
    password: string;
  }

  export type LoginResponseBody ={
    accessToken: string;
  }
  
  export type RegisterRequestBody ={
    username: string;
    email: string;
    password: string;
  }

  export type RegisterResponseBody ={
    _id: string;
    email: string;
  }

  export interface User {
    id: string;
    username: string;
    email: string;
  }
  
  export interface CurrentUserResponseBody {
    user: User;
  }
  
  export interface CurrentUserRequestBody extends Request  {
    user?: User; 
  }
  
  export interface AuthenticatedRequest extends Request {
    user: User;
  }