import express from "express";
import {
    getContact,
    getContacts,
    createContact,
    updateContact,
    deleteContact,
} from "./contactController";
import validateToken from "../../../core/middleware/validateTokenHandler";

const router = express.Router();


router.use(validateToken);
router.route('/').get(getContacts).post(createContact)
router.route('/:id').get(getContact).put(updateContact).delete(deleteContact)

export default router;