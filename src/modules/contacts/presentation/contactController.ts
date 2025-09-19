import { Request, Response } from "express";
import asyncHandler from "express-async-handler"
import Contact from "../infrastructure/contactModel"
import { ContactsRequestBody, ContactsResponseBody, CreateContactResponseBody, DeleteContactResponseBody, GetContactRequestBody, GetContactResponseBody, UpdateContactResponseBody } from "../../../types/contacts";

//@desc Get all contacts
//@route GET /api/contacts
//@access private
const getContacts = asyncHandler(async (req: ContactsRequestBody, res: Response<ContactsResponseBody>) => {
    if (!req.user) {
        res.status(401);
        throw new Error("Not authorized");
    }

    const contacts = await Contact.find({ user_id: req.user.id });
    res.status(200).json(contacts)
})

//@desc Create New contacts
//@route POST /api/contacts
//@access private
const createContact = asyncHandler(async (req: ContactsRequestBody, res: Response<CreateContactResponseBody>) => {
    if (!req.user) {
        res.status(401);
        throw new Error("Not authorized");
    }

    console.log("the req body is:", req.body)

    const { name, email, phone } = req.body;
    if (!name || !email || !phone) {
        res.status(400);

        throw new Error("All fields are required!")
    }

    const contact = await Contact.create({
        user_id: req.user.id,
        name,
        email,
        phone,
    });

    res.status(201).json({ contact })
})

//@desc Get contact
//@route GET /api/contacts/:id
//@access private
const getContact = asyncHandler(async (req: Request<GetContactRequestBody>, res: Response<GetContactResponseBody>) => {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }

    res.status(200).json(contact)
})

//@desc Update contact
//@route PUT /api/contacts/:id
//@access private
const updateContact = asyncHandler(async (req: ContactsRequestBody, res: Response<UpdateContactResponseBody>) => {
    if (!req.user) {
        res.status(401);
        throw new Error("Not authorized");
    }

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }

    if (contact.user_id.toString() !== req.user.id) {
        res.status(403);
        throw new Error("User don't have permission to update contact.")
    }

    const updatedContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.status(200).json(updatedContact)
})

//@desc delete contact
//@route DELETE /api/contacts/:id
//@access private
const deleteContact = asyncHandler(async (req: ContactsRequestBody, res: Response<DeleteContactResponseBody>) => {
    if (!req.user) {
        res.status(401);
        throw new Error("Not authorized");
    }

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }

    if (contact.user_id.toString() !== req.user.id) {
        res.status(403);
        throw new Error("User don't have permission to delete contact.")
    }

    await contact.deleteOne({ _id: req.params.id });

    res.status(200).json({ message: "Contact deleted successfully", contact });
});

export {
    getContact,
    getContacts,
    createContact,
    updateContact,
    deleteContact,
};
