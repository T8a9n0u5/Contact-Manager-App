const asyncHandler = require("express-async-handler");
// const Contact = require("../models/contactModel.js");
const Contact = require('../models/contactModel');


const getContacts = asyncHandler (async (req, res) => {
    const contacts = await Contact.find({user_id: req.user.id});
    res.status(200).json(contacts);
});

const getContact = asyncHandler (async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }
    res.status(200).json(contact);
});

const createContact = asyncHandler (async (req, res) => {
    console.log("The requested body is:", req.body);
    const {name, email, phone} = req.body;
    if(!name || !email || !phone) {
        res.status(400);
        throw new Error("All fields are requires!");
    }
    const contact = await Contact.create({
        name, email, phone, user_id: req.user.id
    });
    
    // res.status(200).json({message: "create contacts"});
    res.status(200).json(contact);

});

const updateContact = asyncHandler (async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found"); 
    }
    if(contact.user_id.toString() !== req.user.id){
        res.status(403);
        throw new Error("User don't have Permission to update other user contacts");
    }
    const updatedContact = await Contact.findByIdAndUpdate(
        req.params.id, req.body, {new: true}
    );
    res.status(200).json(updatedContact);
});

const deleteContact = asyncHandler (async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found"); 
    }
     if(contact.user_id.toString() !== req.user.id){
        res.status(403);
        throw new Error("User don't have Permission to update other user contacts");
    }
    const deletedcontact = await Contact.findByIdAndDelete(req.params.id);
    // await Contact.remove();
    res.status(200).json(deletedcontact);
});

module.exports = {getContacts, getContact, createContact, updateContact, deleteContact};