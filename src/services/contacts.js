import { Contact } from '../db/models/contact.js';

export const getAllContacts = async ({
    page = 1,
    perPage = 10,
    sortOrder = 'asc',
    sortBy = '_id',
    filter = {},
    userId,
}) => {
    const limit = parseInt(perPage, 10);
    const skip = (parseInt(page, 10) - 1) * limit;

    const sortDirection = sortOrder === 'desc' ? -1 : 1;

    const finalFilter = { ...filter, userId };

    const totalItems = await Contact.countDocuments(finalFilter);

    const contacts = await Contact.find(finalFilter)
        .sort({ [sortBy]: sortDirection })
        .skip(skip)
        .limit(limit);

    const totalPages = Math.ceil(totalItems / limit);

    return {
        data: contacts,
        page: parseInt(page, 10),
        perPage: limit,
        totalItems,
        totalPages,
        hasPreviousPage: page > 1,
        hasNextPage: page < totalPages,
    };
};

export const getContactById = async (contactId, userId) => {
    return await Contact.findOne({ _id: contactId, userId });
};

export const createContact = async (payload) => {
    return await Contact.create(payload);
};

export const updateContact = async (contactId, userId, payload) => {
    return await Contact.findOneAndUpdate({ _id: contactId, userId }, payload, {
        new: true,
    });
};

export const deleteContact = async (contactId, userId) => {
    return await Contact.findOneAndDelete({ _id: contactId, userId });
};
