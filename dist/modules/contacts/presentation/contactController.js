"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteContact = exports.updateContact = exports.createContact = exports.getContacts = exports.getContact = void 0;
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const contactModel_1 = __importDefault(require("../infrastructure/contactModel"));
//@desc Get all contacts
//@route GET /api/contacts
//@access private
const getContacts = (0, express_async_handler_1.default)(async (req, res) => {
    if (!req.user) {
        res.status(401);
        throw new Error("Not authorized");
    }
    const contacts = await contactModel_1.default.find({ user_id: req.user.id });
    res.status(200).json(contacts);
});
exports.getContacts = getContacts;
//@desc Create New contacts
//@route POST /api/contacts
//@access private
const createContact = (0, express_async_handler_1.default)(async (req, res) => {
    if (!req.user) {
        res.status(401);
        throw new Error("Not authorized");
    }
    console.log("the req body is:", req.body);
    const { name, email, phone } = req.body;
    if (!name || !email || !phone) {
        res.status(400);
        throw new Error("All fields are required!");
    }
    const contact = await contactModel_1.default.create({
        user_id: req.user.id,
        name,
        email,
        phone,
    });
    res.status(201).json({ contact });
});
exports.createContact = createContact;
//@desc Get contact
//@route GET /api/contacts/:id
//@access private
const getContact = (0, express_async_handler_1.default)(async (req, res) => {
    const contact = await contactModel_1.default.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }
    res.status(200).json(contact);
});
exports.getContact = getContact;
//@desc Update contact
//@route PUT /api/contacts/:id
//@access private
const updateContact = (0, express_async_handler_1.default)(async (req, res) => {
    if (!req.user) {
        res.status(401);
        throw new Error("Not authorized");
    }
    const contact = await contactModel_1.default.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }
    if (contact.user_id.toString() !== req.user.id) {
        res.status(403);
        throw new Error("User don't have permission to update contact.");
    }
    const updatedContact = await contactModel_1.default.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedContact);
});
exports.updateContact = updateContact;
//@desc delete contact
//@route DELETE /api/contacts/:id
//@access private
const deleteContact = (0, express_async_handler_1.default)(async (req, res) => {
    if (!req.user) {
        res.status(401);
        throw new Error("Not authorized");
    }
    const contact = await contactModel_1.default.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }
    if (contact.user_id.toString() !== req.user.id) {
        res.status(403);
        throw new Error("User don't have permission to delete contact.");
    }
    await contact.deleteOne({ _id: req.params.id });
    res.status(200).json({ message: "Contact deleted successfully", contact });
});
exports.deleteContact = deleteContact;
//# sourceMappingURL=contactController.js.map