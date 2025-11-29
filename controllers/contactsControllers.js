import { Contact } from "../db/db.js";
import HttpError from "../helpers/HttpError.js";

export const getAllContacts = async (req, res, next) => {
    try {
        const contacts = await Contact.findAll();
        res.json(contacts);
    } catch (err) {
        next(err);
    }
};

export const getOneContact = async (req, res, next) => {
    try {
        const contact = await Contact.findByPk(req.params.id);
        if (!contact) throw HttpError(404);
        res.json(contact);
    } catch (err) {
        next(err);
    }
};

export const deleteContact = async (req, res, next) => {
    try {
        const contact = await Contact.findByPk(req.params.id);
        if (!contact) throw HttpError(404);
        await contact.destroy();
        res.json({ message: "Contact deleted" });
    } catch (err) {
        next(err);
    }
};

export const createContact = async (req, res, next) => {
    try {
        const { name, email, phone, favorite } = req.body;
        if (!name || !email || !phone) throw HttpError(400);
        const contact = await Contact.create({ name, email, phone, favorite });
        res.status(201).json(contact);
    } catch (err) {
        next(err);
    }
};

export const updateContact = async (req, res, next) => {
    try {
        const contact = await Contact.findByPk(req.params.id);
        if (!contact) throw HttpError(404);
        await contact.update(req.body);
        res.json(contact);
    } catch (err) {
        next(err);
    }
};

export const updateStatusContact = async (req, res, next) => {
    try {
        const { favorite } = req.body;
        if (favorite === undefined) throw HttpError(400);

        const contact = await Contact.findByPk(req.params.id);
        if (!contact) throw HttpError(404);

        contact.favorite = favorite;
        await contact.save();
        res.json(contact);
    } catch (err) {
        next(err);
    }
};
