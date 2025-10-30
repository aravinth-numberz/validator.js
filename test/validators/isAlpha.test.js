import assert from 'assert';
import validator from '../..';

describe('isAlpha', () => {
  it('should handle edge cases and different ignore options', () => {
    // Test with RegExp ignore option
    const regexIgnore = /[0-9]/g;
    assert.strictEqual(validator.isAlpha('abc123def', 'en-US', { ignore: regexIgnore }), true);
    assert.strictEqual(validator.isAlpha('abc123def456', 'en-US', { ignore: regexIgnore }), true);

    // Test with string ignore option containing special regex characters
    assert.strictEqual(validator.isAlpha('abc.def', 'en-US', { ignore: '.' }), true);
    assert.strictEqual(validator.isAlpha('abc[def]', 'en-US', { ignore: '[]' }), true);
    assert.strictEqual(validator.isAlpha('abc(def)', 'en-US', { ignore: '()' }), true);
    assert.strictEqual(validator.isAlpha('abc*def+', 'en-US', { ignore: '*+' }), true);
    assert.strictEqual(validator.isAlpha('abc?def^', 'en-US', { ignore: '?^' }), true);
    assert.strictEqual(validator.isAlpha('abc$def|', 'en-US', { ignore: '$|' }), true);
    assert.strictEqual(validator.isAlpha('abc#def\\', 'en-US', { ignore: '#\\' }), true);

    // Test with empty ignore string
    assert.strictEqual(validator.isAlpha('abc', 'en-US', { ignore: '' }), true);
    assert.strictEqual(validator.isAlpha('abc123', 'en-US', { ignore: '' }), false);

    // Test error case for invalid ignore type
    assert.throws(() => {
      validator.isAlpha('abc', 'en-US', { ignore: 123 });
    }, /ignore should be instance of a String or RegExp/);

    assert.throws(() => {
      validator.isAlpha('abc', 'en-US', { ignore: {} });
    }, /ignore should be instance of a String or RegExp/);

    assert.throws(() => {
      validator.isAlpha('abc', 'en-US', { ignore: [] });
    }, /ignore should be instance of a String or RegExp/);

    // Test error case for invalid locale
    assert.throws(() => {
      validator.isAlpha('abc', 'invalid-locale');
    }, /Invalid locale 'invalid-locale'/);

    // Test with different valid locales
    assert.strictEqual(validator.isAlpha('abc', 'en-US'), true);
    assert.strictEqual(validator.isAlpha('ñoño', 'es-ES'), true);

    // Test with no options parameter (should use defaults)
    assert.strictEqual(validator.isAlpha('abc'), true);
    assert.strictEqual(validator.isAlpha('abc123'), false);
  });
});
