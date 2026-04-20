const ResourceAvailabilityBlockModel = require('../models/resourceAvailabilityBlockModel');

describe('Resource Availability Block Model', () => {
  it('should be a valid model with required methods', () => {
    expect(typeof ResourceAvailabilityBlockModel.getAllBlocks).toBe('function');
    expect(typeof ResourceAvailabilityBlockModel.getBlockById).toBe('function');
    expect(typeof ResourceAvailabilityBlockModel.getBlocksByResourceId).toBe('function');
    expect(typeof ResourceAvailabilityBlockModel.getActiveBlocksForResource).toBe('function');
    expect(typeof ResourceAvailabilityBlockModel.createBlock).toBe('function');
    expect(typeof ResourceAvailabilityBlockModel.updateBlock).toBe('function');
    expect(typeof ResourceAvailabilityBlockModel.deleteBlock).toBe('function');
    expect(typeof ResourceAvailabilityBlockModel.getBlockCount).toBe('function');
    expect(typeof ResourceAvailabilityBlockModel.isResourceAvailable).toBe('function');
  });
});
