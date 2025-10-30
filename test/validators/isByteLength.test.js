import assert from 'assert';
import validator from '../..';

describe('isByteLength', () => {
  it('should handle edge cases and different parameter combinations', () => {
    // Test with options object having undefined max (should use default behavior)
    assert.strictEqual(validator.isByteLength('test', { min: 2 }), true);
    assert.strictEqual(validator.isByteLength('a', { min: 2 }), false);

    // Test with options object having min: 0 (should use 0 as min)
    assert.strictEqual(validator.isByteLength('', { min: 0, max: 5 }), true);
    assert.strictEqual(validator.isByteLength('test', { min: 0, max: 5 }), true);

    // Test with options object having no min property (should default to 0)
    assert.strictEqual(validator.isByteLength('test', { max: 5 }), true);
    assert.strictEqual(validator.isByteLength('', { max: 5 }), true);

    // Test backwards compatibility with arguments (non-object options)
    assert.strictEqual(validator.isByteLength('test', 2, 6), true);
    assert.strictEqual(validator.isByteLength('a', 2, 6), false);
    assert.strictEqual(validator.isByteLength('toolong', 2, 6), false);

    // Test backwards compatibility with only min argument
    assert.strictEqual(validator.isByteLength('test', 2), true);
    assert.strictEqual(validator.isByteLength('a', 2), false);

    // Test with undefined max in backwards compatibility mode
    assert.strictEqual(validator.isByteLength('verylongstring', 2, undefined), true);

    // Test with special characters that have different byte lengths
    assert.strictEqual(validator.isByteLength('café', { min: 5, max: 5 }), true); // é is 2 bytes in UTF-8
    assert.strictEqual(validator.isByteLength('🙂', { min: 4, max: 4 }), true); // emoji is 4 bytes

    // Test edge case where length equals min
    assert.strictEqual(validator.isByteLength('ab', { min: 2, max: 5 }), true);

    // Test edge case where length equals max
    assert.strictEqual(validator.isByteLength('abcde', { min: 2, max: 5 }), true);
  });
});
