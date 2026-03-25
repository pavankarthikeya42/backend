const express = require('express');
const contactRouter = express.Router();
const contactModel = require('../model/contactModel');

contactRouter.get('/contact', async (req, res) => {
    try {
        const data = await contactModel.find();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

contactRouter.post('/contact', async (req, res) => {
    try {
        const { name, email, phone } = req.body;
        const newContact = new contactModel({ name, email, phone });
        await newContact.save();

        res.json({
            message: "Contact saved & email sent successfully ✅",
            data: newContact
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
contactRouter.delete('/contact/:id', async (req, res) => {
    try {
        const deletedContact = await contactModel.findByIdAndDelete(req.params.id);

        if (!deletedContact) {
            return res.status(404).json({ message: "Contact not found" });
        }

        res.json({
            message: "Contact deleted successfully 🗑️",
            data: deletedContact
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
contactRouter.put('/contact/:id', async (req, res) => {
    try {
        const updatedContact = await contactModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedContact) {
            return res.status(404).json({ message: "Contact not found" });
        }

        res.json({
            message: "Contact updated successfully ✅",
            data: updatedContact
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = contactRouter;