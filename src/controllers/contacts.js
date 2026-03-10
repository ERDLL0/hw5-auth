import * as contactServices from '../services/contacts.js';
import createHttpError from 'http-errors';
import { saveFileToCloudinary } from '../utils/saveFileToCloudinary.js';

export const getContactsController = async (req, res) => {
    const { page, perPage, sortBy, sortOrder, isFavourite, type } = req.query;
    const userId = req.user._id;

    const filter = {};
    if (isFavourite !== undefined) {
        filter.isFavourite = isFavourite === 'true';
    }
    if (type) {
        filter.contactType = type;
    }

    const contactsData = await contactServices.getAllContacts({
        page,
        perPage,
        sortBy,
        sortOrder,
        filter,
        userId,
    });

    res.status(200).json({
        status: 200,
        message: 'Successfully found contacts!',
        data: contactsData,
    });
};

export const getContactByIdController = async (req, res) => {
    const { contactId } = req.params;
    const userId = req.user._id;
    const contact = await contactServices.getContactById(contactId, userId);

    if (!contact) {
        throw createHttpError(404, 'Contact not found');
    }

    res.status(200).json({
        status: 200,
        message: `Successfully found contact with id ${contactId}!`,
        data: contact,
    });
};

export const createContactController = async (req, res) => {
    const userId = req.user._id;
    let photo = null;

    if (req.file) {
        photo = await saveFileToCloudinary(req.file);
    }

    const contact = await contactServices.createContact({
        ...req.body,
        userId,
        photo,
    });

    res.status(201).json({
        status: 201,
        message: 'Successfully created a contact!',
        data: contact,
    });
};

export const updateContactController = async (req, res) => {
    const { contactId } = req.params;
    const userId = req.user._id;
    let photo = null;

    if (req.file) {
        photo = await saveFileToCloudinary(req.file);
    }

    const payload = { ...req.body };
    if (photo) {
        payload.photo = photo;
    } else if (req.body.photo) {
        payload.photo = req.body.photo;
    }

    const result = await contactServices.updateContact(contactId, userId, payload);

    if (!result) {
        throw createHttpError(404, 'Contact not found');
    }

    res.status(200).json({
        status: 200,
        message: 'Successfully updated a contact!',
        data: result,
    });
};

export const deleteContactController = async (req, res) => {
    const { contactId } = req.params;
    const userId = req.user._id;
    const result = await contactServices.deleteContact(contactId, userId);

    if (!result) {
        throw createHttpError(404, 'Contact not found');
    }

    res.status(204).send();
};
