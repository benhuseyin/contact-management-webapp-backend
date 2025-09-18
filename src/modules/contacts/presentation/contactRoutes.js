const express = require("express");
const router = express.Router();
const { getContact, getContacts, createContact, updateContact, deleteContact } = require("./contactController");
const validateToken = require("../../../../core/middleware/validateTokenHandler");

router.use(validateToken);
router.route('/').get(getContacts).post(createContact)
router.route('/:id').get(getContact).put(updateContact).delete(deleteContact)

module.exports = router;