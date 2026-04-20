const BookingNoteModel = require('../models/bookingNoteModel');
const logger = require('../utils/logger');

class BookingNoteController {
  static async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = 10;
      const offset = (page - 1) * limit;

      const notes = await BookingNoteModel.getAllNotes(limit, offset);
      const total = await BookingNoteModel.getNoteCount();

      res.json({
        success: true,
        data: notes,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getById(req, res) {
    try {
      const { id } = req.params;
      const note = await BookingNoteModel.getNoteById(id);

      if (!note) {
        return res.status(404).json({ success: false, error: 'Note not found' });
      }

      res.json({ success: true, data: note });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getByBookingId(req, res) {
    try {
      const { bookingId } = req.params;
      const notes = await BookingNoteModel.getNotesByBookingId(bookingId);

      res.json({
        success: true,
        data: notes,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getPublicByBookingId(req, res) {
    try {
      const { bookingId } = req.params;
      const notes = await BookingNoteModel.getPublicNotesByBookingId(bookingId);

      res.json({
        success: true,
        data: notes,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async create(req, res) {
    try {
      const { bookingId, userId, note, isInternal } = req.body;

      if (!bookingId || !userId || !note) {
        return res.status(400).json({
          success: false,
          error: 'bookingId, userId, and note are required',
        });
      }

      const newNote = await BookingNoteModel.createNote(bookingId, userId, note, isInternal || false);

      res.status(201).json({
        success: true,
        data: newNote,
        message: 'Note created successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async update(req, res) {
    try {
      const { id } = req.params;
      const { note } = req.body;

      if (!note) {
        return res.status(400).json({
          success: false,
          error: 'note is required',
        });
      }

      const updatedNote = await BookingNoteModel.updateNote(id, note);

      if (!updatedNote) {
        return res.status(404).json({ success: false, error: 'Note not found' });
      }

      res.json({
        success: true,
        data: updatedNote,
        message: 'Note updated successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async delete(req, res) {
    try {
      const { id } = req.params;
      const note = await BookingNoteModel.deleteNote(id);

      if (!note) {
        return res.status(404).json({ success: false, error: 'Note not found' });
      }

      res.json({
        success: true,
        data: note,
        message: 'Note deleted successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = BookingNoteController;
