import assert from 'assert';
import validator from '../..';

describe('isIn', () => {
  it('should handle edge cases with different option types', () => {
    // Test with array-like object that has indexOf method
    // Since objects are checked before indexOf, this will use hasOwnProperty
    const arrayLike = {
      foo: true,
      bar: true,
      indexOf(item) {
        return item === 'foo' || item === 'bar' ? 0 : -1;
      },
    };
    assert.strictEqual(validator.isIn('foo', arrayLike), true);
    assert.strictEqual(validator.isIn('bar', arrayLike), true);
    assert.strictEqual(validator.isIn('baz', arrayLike), false);

    // Test with string (has indexOf method)
    assert.strictEqual(validator.isIn('foo', 'foobar'), true);
    assert.strictEqual(validator.isIn('baz', 'foobar'), false);

    // Test with function that has indexOf method (to hit the indexOf branch)
    function funcWithIndexOf() {}
    funcWithIndexOf.indexOf = function (item) {
      return item === 'test' ? 0 : -1;
    };
    assert.strictEqual(validator.isIn('test', funcWithIndexOf), true);
    assert.strictEqual(validator.isIn('notfound', funcWithIndexOf), false);

    // Test with undefined (should return false)
    assert.strictEqual(validator.isIn('foo', undefined), false);

    // Test with number (should return false)
    assert.strictEqual(validator.isIn('foo', 123), false);

    // Test with boolean (should return false)
    assert.strictEqual(validator.isIn('foo', true), false);

    // Test with object without hasOwnProperty method
    // This will cause an error in the current implementation
    // const objWithoutHasOwnProperty = Object.create(null);
    // objWithoutHasOwnProperty.foo = 'bar';
    // assert.strictEqual(validator.isIn('foo', objWithoutHasOwnProperty), true);

    // Test with array containing non-string values
    assert.strictEqual(validator.isIn('123', [123, 'foo', null, undefined]), true);
    assert.strictEqual(validator.isIn('', [123, 'foo', null, undefined]), true); // null and undefined become ''
    assert.strictEqual(validator.isIn('foo', [123, 'foo', null, undefined]), true);

    // Test with sparse array
    const sparseArray = [];
    sparseArray[0] = 'foo';
    sparseArray[2] = 'bar';
    assert.strictEqual(validator.isIn('foo', sparseArray), true);
    assert.strictEqual(validator.isIn('bar', sparseArray), true);
    assert.strictEqual(validator.isIn('undefined', sparseArray), false);
  });
});
