import { GetContactRequestBody } from "../../../types/contacts";
declare const getContacts: import("express").RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
declare const createContact: import("express").RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
declare const getContact: import("express").RequestHandler<GetContactRequestBody, any, any, import("qs").ParsedQs, Record<string, any>>;
declare const updateContact: import("express").RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
declare const deleteContact: import("express").RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
export { getContact, getContacts, createContact, updateContact, deleteContact, };
