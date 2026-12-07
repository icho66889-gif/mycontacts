const asyncHandler = require('express-async-handler');
const Contact = require('../models/contactModel');

const getAllContacts = asyncHandler(async (req, res) => {
	const contacts = await Contact.find();
	res.render("index", { contacts: contacts });
});

const createContact = asyncHandler(async (req, res) => {
	const { name, email, phone } = req.body;
	if (!name || !email || !phone) {
		res.status(400);
		throw new Error('Please provide name, email, and phone');
	}
	const contact = await Contact.create({
		name,
		email,
		phone
	});
	res.status(201).send(contact);
});

const getContact = asyncHandler(async (req, res) => {
	const contact = await Contact.findById(req.params.id);
	if (!contact) {
		res.status(404);
		throw new Error('Contact not found');
	}
	res.render("update", { contact: contact });
});

const updateContact = asyncHandler(async (req, res) => {
	const contact = await Contact.findById(req.params.id);
	if (!contact) {
		res.status(404);
		throw new Error('Contact not found');
	}
	const { name, email, phone } = req.body;
	contact.name = name;
	contact.email = email;
	contact.phone = phone;
	await contact.save();
	res.redirect('/contacts');
});

const deleteContact = asyncHandler(async (req, res) => {
	const contact = await Contact.findById(req.params.id);
	if (!contact) {
		res.status(404);
		throw new Error('Contact not found');
	}
	await Contact.findByIdAndDelete(req.params.id);
	res.redirect('/contacts');
});

module.exports = {
	getAllContacts,
	createContact,
	getContact,
	updateContact,
	deleteContact
};