const PermissionModel = require('../models/permissionModel');

describe('Permission Model', () => {
  it('should be a valid model with required methods', () => {
    expect(typeof PermissionModel.getAllPermissions).toBe('function');
    expect(typeof PermissionModel.getPermissionById).toBe('function');
    expect(typeof PermissionModel.createPermission).toBe('function');
    expect(typeof PermissionModel.updatePermission).toBe('function');
    expect(typeof PermissionModel.deletePermission).toBe('function');
    expect(typeof PermissionModel.getPermissionCount).toBe('function');
  });
});
