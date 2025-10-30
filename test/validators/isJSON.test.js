import assert from 'assert';
import validator from '../../src/index';

describe('isJSON', () => {
  it('should validate JSON objects', () => {
    assert.strictEqual(validator.isJSON('{}'), true);
    assert.strictEqual(validator.isJSON('{"key": "value"}'), true);
    assert.strictEqual(validator.isJSON('{"nested": {"key": "value"}}'), true);
  });

  it('should validate JSON arrays', () => {
    assert.strictEqual(validator.isJSON('[]'), true);
    assert.strictEqual(validator.isJSON('[1, 2, 3]'), true);
    assert.strictEqual(validator.isJSON('["string", "array"]'), true);
    assert.strictEqual(validator.isJSON('[{"key": "value"}]'), true);
  });

  it('should reject JSON primitives by default', () => {
    assert.strictEqual(validator.isJSON('null'), false);
    assert.strictEqual(validator.isJSON('true'), false);
    assert.strictEqual(validator.isJSON('false'), false);
    assert.strictEqual(validator.isJSON('123'), false);
    assert.strictEqual(validator.isJSON('"string"'), false);
  });

  it('should accept JSON primitives when allow_primitives is true', () => {
    const options = { allow_primitives: true };
    assert.strictEqual(validator.isJSON('null', options), true);
    assert.strictEqual(validator.isJSON('true', options), true);
    assert.strictEqual(validator.isJSON('false', options), true);
    // Numbers and strings should still be rejected even with allow_primitives
    assert.strictEqual(validator.isJSON('123', options), false);
    assert.strictEqual(validator.isJSON('"string"', options), false);
  });

  it('should reject invalid JSON', () => {
    assert.strictEqual(validator.isJSON('{key: "value"}'), false); // unquoted key
    assert.strictEqual(validator.isJSON("{'key': 'value'}"), false); // single quotes
    assert.strictEqual(validator.isJSON('{'), false); // incomplete
    assert.strictEqual(validator.isJSON('{"key": value}'), false); // unquoted value
    assert.strictEqual(validator.isJSON('undefined'), false); // undefined
    assert.strictEqual(validator.isJSON(''), false); // empty string
    assert.strictEqual(validator.isJSON('not json'), false); // plain text
  });

  it('should handle edge cases', () => {
    // Test with whitespace
    assert.strictEqual(validator.isJSON('  {}  '), true);
    assert.strictEqual(validator.isJSON('\n{\n  "key": "value"\n}\n'), true);

    // Test with special characters in strings
    assert.strictEqual(validator.isJSON('{"key": "value with \\"quotes\\""}'), true);
    assert.strictEqual(validator.isJSON('{"unicode": "测试"}'), true);

    // Test deeply nested structures
    assert.strictEqual(validator.isJSON('{"a": {"b": {"c": {"d": "deep"}}}}'), true);
  });

  it('should handle options parameter correctly', () => {
    // Test with undefined options
    assert.strictEqual(validator.isJSON('{}', undefined), true);
    assert.strictEqual(validator.isJSON('null', undefined), false);

    // Test with empty options object
    assert.strictEqual(validator.isJSON('{}', {}), true);
    assert.strictEqual(validator.isJSON('null', {}), false);

    // Test with allow_primitives explicitly set to false
    assert.strictEqual(validator.isJSON('null', { allow_primitives: false }), false);
    assert.strictEqual(validator.isJSON('true', { allow_primitives: false }), false);
    assert.strictEqual(validator.isJSON('false', { allow_primitives: false }), false);
  });

  it('should handle malformed JSON that throws parsing errors', () => {
    // These should all return false due to JSON.parse throwing errors
    assert.strictEqual(validator.isJSON('{key}'), false);
    assert.strictEqual(validator.isJSON('[1,2,]'), false); // trailing comma
    assert.strictEqual(validator.isJSON('{"key": 0x1}'), false); // hex numbers
    assert.strictEqual(validator.isJSON('{key: /regex/}'), false); // regex
    assert.strictEqual(validator.isJSON('function() {}'), false); // function
  });

  it('should handle edge cases with falsy and truthy primitives', () => {
    // Test falsy primitives that are not in the allowed primitives list
    assert.strictEqual(validator.isJSON('0'), false); // falsy number
    assert.strictEqual(validator.isJSON('""'), false); // empty string
    assert.strictEqual(validator.isJSON('0', { allow_primitives: false }), false);
    assert.strictEqual(validator.isJSON('""', { allow_primitives: false }), false);

    // Test truthy primitives that should be rejected
    assert.strictEqual(validator.isJSON('1'), false); // truthy number
    assert.strictEqual(validator.isJSON('"hello"'), false); // non-empty string
    assert.strictEqual(validator.isJSON('1', { allow_primitives: false }), false);
    assert.strictEqual(validator.isJSON('"hello"', { allow_primitives: false }), false);

    // Even with allow_primitives: true, numbers and strings should be rejected
    assert.strictEqual(validator.isJSON('0', { allow_primitives: true }), false);
    assert.strictEqual(validator.isJSON('1', { allow_primitives: true }), false);
    assert.strictEqual(validator.isJSON('""', { allow_primitives: true }), false);
    assert.strictEqual(validator.isJSON('"hello"', { allow_primitives: true }), false);
  });

  it('should test all branches in the return statement', () => {
    // Branch 1: includes(primitives, obj) returns true
    // This happens when allow_primitives is true and obj is null, false, or true
    assert.strictEqual(validator.isJSON('null', { allow_primitives: true }), true);
    assert.strictEqual(validator.isJSON('false', { allow_primitives: true }), true);
    assert.strictEqual(validator.isJSON('true', { allow_primitives: true }), true);

    // Branch 2: includes(primitives, obj) returns false, then check right side
    // Branch 3: !!obj is true and typeof obj === 'object' is true (objects and arrays)
    assert.strictEqual(validator.isJSON('{}'), true);
    assert.strictEqual(validator.isJSON('[]'), true);
    assert.strictEqual(validator.isJSON('{"key": "value"}'), true);

    // Branch 4: !!obj is false (falsy values not in primitives)
    // When allow_primitives is false, null should hit this branch
    assert.strictEqual(validator.isJSON('null'), false);

    // Branch 5: !!obj is true but typeof obj === 'object' is false
    // This happens with truthy primitives like numbers and strings
    assert.strictEqual(validator.isJSON('42'), false);
    assert.strictEqual(validator.isJSON('"test"'), false);

    // Additional edge case: typeof null === 'object' is true in JavaScript
    // but null is falsy, so !!null is false, making the whole expression false
    // unless null is in the primitives array
    assert.strictEqual(validator.isJSON('null', { allow_primitives: false }), false);
  });
});
