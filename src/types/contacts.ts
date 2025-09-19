import { Request } from "express";
import { User } from "./auth";

export interface Contact {
    userId: string;
    name: string;
    email: string;
    phone: string
}

export interface ContactsRequestBody extends Request {
    user?: User;
}

export type ContactsResponseBody = Contact[];

export interface CreateContactResponseBody {
    contact: Contact;
}

export type GetContactRequestBody = {
    id: string
}

export type GetContactResponseBody = Contact;

export type UpdateContactResponseBody = Contact;

export type DeleteContactResponseBody = {
    message: string;
    contact: Contact;
};