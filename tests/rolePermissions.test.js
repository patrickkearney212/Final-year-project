const RolePermissionModel = require('../models/rolePermissionModel');

describe('Role Permission Model', () => {
  it('should be a valid model with required methods', () => {
    expect(typeof RolePermissionModel.getPermissionsByRole).toBe('function');
    expect(typeof RolePermissionModel.getRolesByPermission).toBe('function');
    expect(typeof RolePermissionModel.assignPermissionToRole).toBe('function');
    expect(typeof RolePermissionModel.removePermissionFromRole).toBe('function');
    expect(typeof RolePermissionModel.hasPermission).toBe('function');
  });
});
