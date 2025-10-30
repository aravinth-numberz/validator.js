import assert from 'assert';
import validator from '../..';

describe('isInt', () => {
  it('should handle lt and gt options and edge cases', () => {
    // Test lt (less than) option
    assert.strictEqual(validator.isInt('5', { lt: 10 }), true);
    assert.strictEqual(validator.isInt('10', { lt: 10 }), false);
    assert.strictEqual(validator.isInt('15', { lt: 10 }), false);

    // Test gt (greater than) option
    assert.strictEqual(validator.isInt('15', { gt: 10 }), true);
    assert.strictEqual(validator.isInt('10', { gt: 10 }), false);
    assert.strictEqual(validator.isInt('5', { gt: 10 }), false);

    // Test combination of lt and gt
    assert.strictEqual(validator.isInt('15', { gt: 10, lt: 20 }), true);
    assert.strictEqual(validator.isInt('10', { gt: 10, lt: 20 }), false);
    assert.strictEqual(validator.isInt('20', { gt: 10, lt: 20 }), false);

    // Test with null/undefined values for min/max/lt/gt
    assert.strictEqual(validator.isInt('5', { min: null }), true);
    assert.strictEqual(validator.isInt('5', { max: null }), true);
    assert.strictEqual(validator.isInt('5', { lt: null }), true);
    assert.strictEqual(validator.isInt('5', { gt: null }), true);

    assert.strictEqual(validator.isInt('5', { min: undefined }), true);
    assert.strictEqual(validator.isInt('5', { max: undefined }), true);
    assert.strictEqual(validator.isInt('5', { lt: undefined }), true);
    assert.strictEqual(validator.isInt('5', { gt: undefined }), true);

    // Test edge cases where values equal the boundaries
    assert.strictEqual(validator.isInt('10', { min: 10 }), true);
    assert.strictEqual(validator.isInt('10', { max: 10 }), true);

    // Test with negative numbers
    assert.strictEqual(validator.isInt('-5', { gt: -10, lt: 0 }), true);
    assert.strictEqual(validator.isInt('-10', { gt: -10 }), false);
    assert.strictEqual(validator.isInt('-5', { lt: -10 }), false);

    // Test with options object that doesn't have the properties
    const emptyOptions = {};
    assert.strictEqual(validator.isInt('5', emptyOptions), true);

    // Test with options that have the properties but with falsy values
    assert.strictEqual(validator.isInt('0', {
      min: 0, max: 0, lt: 1, gt: -1,
    }), true);
  });
});
