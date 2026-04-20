const UserRoleModel = require('../models/userRoleModel');

describe('User Role Model', () => {
  it('should be a valid model with required methods', () => {
    expect(typeof UserRoleModel.getRolesByUser).toBe('function');
    expect(typeof UserRoleModel.getUsersByRole).toBe('function');
    expect(typeof UserRoleModel.assignRoleToUser).toBe('function');
    expect(typeof UserRoleModel.removeRoleFromUser).toBe('function');
    expect(typeof UserRoleModel.hasRole).toBe('function');
    expect(typeof UserRoleModel.removeAllRolesFromUser).toBe('function');
  });
});
