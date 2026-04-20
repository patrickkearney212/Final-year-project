const UserSessionModel = require('../models/userSessionModel');

describe('User Session Model', () => {
  it('should be a valid model with required methods', () => {
    expect(typeof UserSessionModel.getAllSessions).toBe('function');
    expect(typeof UserSessionModel.getSessionById).toBe('function');
    expect(typeof UserSessionModel.getSessionsByUserId).toBe('function');
    expect(typeof UserSessionModel.getSessionByToken).toBe('function');
    expect(typeof UserSessionModel.createSession).toBe('function');
    expect(typeof UserSessionModel.deleteSession).toBe('function');
    expect(typeof UserSessionModel.deleteSessionByToken).toBe('function');
    expect(typeof UserSessionModel.deleteAllSessionsForUser).toBe('function');
    expect(typeof UserSessionModel.deleteExpiredSessions).toBe('function');
    expect(typeof UserSessionModel.getSessionCount).toBe('function');
  });
});
