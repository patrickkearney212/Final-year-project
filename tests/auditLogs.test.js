const AuditLogModel = require('../models/auditLogModel');

describe('Audit Log Model', () => {
  it('should be a valid model with required methods', () => {
    expect(typeof AuditLogModel.getAllLogs).toBe('function');
    expect(typeof AuditLogModel.getLogById).toBe('function');
    expect(typeof AuditLogModel.getLogsByUserId).toBe('function');
    expect(typeof AuditLogModel.getLogsByEntity).toBe('function');
    expect(typeof AuditLogModel.getLogsByEntityType).toBe('function');
    expect(typeof AuditLogModel.getLogsByAction).toBe('function');
    expect(typeof AuditLogModel.createLog).toBe('function');
    expect(typeof AuditLogModel.deleteLogById).toBe('function');
    expect(typeof AuditLogModel.deleteOldLogs).toBe('function');
    expect(typeof AuditLogModel.getLogCount).toBe('function');
    expect(typeof AuditLogModel.getLogsInDateRange).toBe('function');
  });
});
