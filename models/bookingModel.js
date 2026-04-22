const pool = require('../config/db');
const ResourceAvailabilityBlockModel = require('./resourceAvailabilityBlockModel');

class BookingModel {
  static async getAllBookings(limit = 10, offset = 0) {
  try {
    const result = await pool.query(
      `SELECT 
         b.id,
         b.resource_id,
         b.user_id,
         b.start_date,
         b.end_date,
         b.status,
         b.total_cost,
         b.created_at,
         b.updated_at,
         u.name AS user_name,
         r.name AS resource_name
       FROM bookings b
       JOIN users u ON b.user_id = u.id
       JOIN resources r ON b.resource_id = r.id
       ORDER BY b.created_at DESC
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Error fetching bookings: ${error.message}`);
  }
}

  static async getBookingById(id) {
  try {
    const result = await pool.query(
      `SELECT 
         b.id,
         b.resource_id,
         b.user_id,
         b.start_date,
         b.end_date,
         b.status,
         b.total_cost,
         b.created_at,
         b.updated_at,
         u.name AS user_name,
         r.name AS resource_name
       FROM bookings b
       JOIN users u ON b.user_id = u.id
       JOIN resources r ON b.resource_id = r.id
       WHERE b.id = $1`,
      [id]
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Error fetching booking: ${error.message}`);
  }
}

  static async getBookingsByUser(userId, limit = 10, offset = 0) {
  try {
    const result = await pool.query(
      `SELECT 
         b.id,
         b.resource_id,
         b.user_id,
         b.start_date,
         b.end_date,
         b.status,
         b.total_cost,
         b.created_at,
         b.updated_at,
         u.name AS user_name,
         r.name AS resource_name
       FROM bookings b
       JOIN users u ON b.user_id = u.id
       JOIN resources r ON b.resource_id = r.id
       WHERE b.user_id = $1
       ORDER BY b.created_at DESC
       LIMIT $2 OFFSET $3`,
      [userId, limit, offset]
    );
    return result.rows;
  } catch (error) {
    throw new Error(`Error fetching user bookings: ${error.message}`);
  }
}
  static async getBookingsByResource(resourceId, limit = 10, offset = 0) {
    try {
      const result = await pool.query(
        `SELECT 
           b.id,
           b.resource_id,
           b.user_id,
           b.start_date,
           b.end_date,
           b.status,
           b.total_cost,
           b.created_at,
           b.updated_at,
           u.name AS user_name,
           r.name AS resource_name
         FROM bookings b
         JOIN users u ON b.user_id = u.id
         JOIN resources r ON b.resource_id = r.id
         WHERE b.resource_id = $1
         ORDER BY b.created_at DESC
         LIMIT $2 OFFSET $3`,
        [resourceId, limit, offset]
      );
      return result.rows;
    } catch (error) {
      throw new Error(`Error fetching resource bookings: ${error.message}`);
    }
  }

  static async getBookingsByStatus(status, limit = 10, offset = 0) {
    try {
      const result = await pool.query(
        `SELECT 
           b.id,
           b.resource_id,
           b.user_id,
           b.start_date,
           b.end_date,
           b.status,
           b.total_cost,
           b.created_at,
           b.updated_at,
           u.name AS user_name,
           r.name AS resource_name
         FROM bookings b
         JOIN users u ON b.user_id = u.id
         JOIN resources r ON b.resource_id = r.id
         WHERE b.status = $1
         ORDER BY b.created_at DESC
         LIMIT $2 OFFSET $3`,
        [status, limit, offset]
      );
      return result.rows;
    } catch (error) {
      throw new Error(`Error fetching bookings by status: ${error.message}`);
    }
  }

  static async validateBookingDates(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const now = new Date();

    if (start >= end) {
      throw new Error('End date must be after start date');
    }

    if (start < now) {
      throw new Error('Start date must be in the future');
    }

    return true;
  }

  static async checkResourceExists(resourceId) {
    try {
      const result = await pool.query(
        'SELECT id, name, status, documentation, capacity, hourly_rate FROM resources WHERE id = $1',
        [resourceId]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error checking resource: ${error.message}`);
    }
  }

  static async checkUserExists(userId) {
    try {
      const result = await pool.query(
        'SELECT id, name, email FROM users WHERE id = $1',
        [userId]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error checking user: ${error.message}`);
    }
  }

  static async checkBookingConflict(resourceId, startDate, endDate, excludeBookingId = null) {
    try {
      let query = `SELECT id FROM bookings 
                   WHERE resource_id = $1 
                   AND status IN ('pending', 'confirmed')
                   AND start_date < $3 AND end_date > $2`;
      const params = [resourceId, startDate, endDate];

      if (excludeBookingId) {
        query += ` AND id != $4`;
        params.push(excludeBookingId);
      }

      const result = await pool.query(query, params);
      return result.rows.length > 0;
    } catch (error) {
      throw new Error(`Error checking booking conflict: ${error.message}`);
    }
  }

  static async checkAvailabilityBlock(resourceId, startDate, endDate) {
    try {
      const isAvailable = await ResourceAvailabilityBlockModel.isResourceAvailable(
        resourceId,
        startDate,
        endDate
      );
      return !isAvailable;
    } catch (error) {
      throw new Error(`Error checking availability blocks: ${error.message}`);
    }
  }

static async countOverlappingBookings(resourceId, startDate, endDate, excludeBookingId = null) {
  try {
    let query = `
      SELECT COUNT(*) AS count
      FROM bookings
      WHERE resource_id = $1
      AND status IN ('pending', 'confirmed')
      AND start_date < $3
      AND end_date > $2
    `;
    const params = [resourceId, startDate, endDate];

    if (excludeBookingId) {
      query += ' AND id != $4';
      params.push(excludeBookingId);
    }

    const result = await pool.query(query, params);
    return parseInt(result.rows[0].count, 10);
  } catch (error) {
    throw new Error(`Error counting overlapping bookings: ${error.message}`);
  }
}

  static async calculateTotalCost(resourceId, startDate, endDate) {
    try {
      const resource = await this.checkResourceExists(resourceId);
      if (!resource) {
        return null;
      }

      const hourlyRate = parseFloat(resource.hourly_rate) || 0;
      if (hourlyRate === 0) {
        return 0;
      }

      const start = new Date(startDate);
      const end = new Date(endDate);
      const hours = (end - start) / (1000 * 60 * 60);

      return parseFloat((hours * hourlyRate).toFixed(2));
    } catch (error) {
      throw new Error(`Error calculating cost: ${error.message}`);
    }
  }

  static async createBooking(resourceId, userId, startDate, endDate, status = 'pending') {
    const client = await pool.connect();
    try {
      // Start transaction
      await client.query('BEGIN');

      // Validate dates
      await this.validateBookingDates(startDate, endDate);

      // Check resource exists and is available
      const resource = await this.checkResourceExists(resourceId);
      if (!resource) {
        throw new Error('Resource not found');
      }

      if (resource.status === 'retired') {
        throw new Error('Resource is retired and cannot be booked');
      }

      // Check user exists
      const user = await this.checkUserExists(userId);
      if (!user) {
        throw new Error('User not found');
      }

      // Check overlapping bookings against capacity
const overlappingCount = await this.countOverlappingBookings(resourceId, startDate, endDate);
const capacity = parseInt(resource.capacity, 10) || 1;

if (overlappingCount >= capacity) {
  throw new Error('Resource has reached its booking capacity for the requested time period');
}

      // Check for availability blocks
      const hasBlock = await this.checkAvailabilityBlock(resourceId, startDate, endDate);
      if (hasBlock) {
        throw new Error('Resource is not available during the requested time period');
      }

      // Calculate total cost
      const totalCost = await this.calculateTotalCost(resourceId, startDate, endDate);

      // Create booking
      const result = await client.query(
        `INSERT INTO bookings (resource_id, user_id, start_date, end_date, status, total_cost) 
         VALUES ($1, $2, $3, $4, $5, $6) 
         RETURNING id, resource_id, user_id, start_date, end_date, status, total_cost, created_at, updated_at`,
        [resourceId, userId, startDate, endDate, status, totalCost]
      );

      // Create initial status history entry
      await client.query(
        `INSERT INTO booking_status_history (booking_id, old_status, new_status, changed_by, reason) 
         VALUES ($1, $2, $3, $4, $5)`,
        [result.rows[0].id, null, status, userId, 'Initial booking creation']
      );

      // Commit transaction
      await client.query('COMMIT');

      return result.rows[0];
    } catch (error) {
      // Rollback transaction on error
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  static async updateBookingStatus(id, newStatus, changedBy, reason = null) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      // Get current booking
      const bookingResult = await client.query(
        'SELECT id, status FROM bookings WHERE id = $1',
        [id]
      );

      if (bookingResult.rows.length === 0) {
        throw new Error('Booking not found');
      }

      const oldStatus = bookingResult.rows[0].status;

      // Update booking status
      const result = await client.query(
        `UPDATE bookings SET status = $1, updated_at = CURRENT_TIMESTAMP 
         WHERE id = $2 
         RETURNING id, resource_id, user_id, start_date, end_date, status, total_cost, created_at, updated_at`,
        [newStatus, id]
      );

      // Record status change in history
      await client.query(
        `INSERT INTO booking_status_history (booking_id, old_status, new_status, changed_by, reason) 
         VALUES ($1, $2, $3, $4, $5)`,
        [id, oldStatus, newStatus, changedBy, reason]
      );

      await client.query('COMMIT');
      return result.rows[0];
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  static async updateBooking(id, updates = {}) {
    try {
      const fields = [];
      const values = [];
      let paramNum = 1;

      if (updates.status !== undefined) {
        fields.push(`status = $${paramNum++}`);
        values.push(updates.status);
      }

      if (updates.total_cost !== undefined) {
        fields.push(`total_cost = $${paramNum++}`);
        values.push(updates.total_cost);
      }

      if (fields.length === 0) {
        const result = await pool.query(
          'SELECT id, resource_id, user_id, start_date, end_date, status, total_cost, created_at, updated_at FROM bookings WHERE id = $1',
          [id]
        );
        return result.rows[0];
      }

      fields.push(`updated_at = CURRENT_TIMESTAMP`);
      values.push(id);

      const query = `UPDATE bookings SET ${fields.join(', ')} WHERE id = $${paramNum} RETURNING id, resource_id, user_id, start_date, end_date, status, total_cost, created_at, updated_at`;

      const result = await pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error updating booking: ${error.message}`);
    }
  }

  static async deleteBooking(id) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      // Delete status history first
      await client.query('DELETE FROM booking_status_history WHERE booking_id = $1', [id]);

      // Delete notes
      await client.query('DELETE FROM booking_notes WHERE booking_id = $1', [id]);

      // Delete booking
      const result = await client.query(
        'DELETE FROM bookings WHERE id = $1 RETURNING id',
        [id]
      );

      await client.query('COMMIT');
      return result.rowCount > 0;
    } catch (error) {
      await client.query('ROLLBACK');
      throw new Error(`Error deleting booking: ${error.message}`);
    } finally {
      client.release();
    }
  }

  static async getBookingCount() {
    try {
      const result = await pool.query('SELECT COUNT(*) as count FROM bookings');
      return parseInt(result.rows[0].count, 10);
    } catch (error) {
      throw new Error(`Error counting bookings: ${error.message}`);
    }
  }

  static async getBookingCountByStatus(status) {
    try {
      const result = await pool.query(
        'SELECT COUNT(*) as count FROM bookings WHERE status = $1',
        [status]
      );
      return parseInt(result.rows[0].count, 10);
    } catch (error) {
      throw new Error(`Error counting bookings: ${error.message}`);
    }
  }
}

module.exports = BookingModel;
