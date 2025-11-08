import {
  throwError,
  throwCustomError,
  resolveValue,
  MyAwesomeError,
  rejectCustomError,
} from './index';

describe('resolveValue', () => {
  test('should resolve provided value', async () => {
    await expect(resolveValue(1)).resolves.toBe(1);
    await expect(resolveValue('test')).resolves.toBe('test');
    await expect(resolveValue(null)).resolves.toBe(null);
    await expect(resolveValue(undefined)).resolves.toBe(undefined);
    await expect(resolveValue({})).resolves.toStrictEqual({});
    await expect(resolveValue([])).resolves.toStrictEqual([]);
    await expect(resolveValue(NaN)).resolves.toBe(NaN);
    await expect(resolveValue(Infinity)).resolves.toBe(Infinity);
    await expect(resolveValue(-Infinity)).resolves.toBe(-Infinity);
    await expect(resolveValue(true)).resolves.toBe(true);
    await expect(resolveValue(false)).resolves.toBe(false);
  });
});

describe('throwError', () => {
  test('should throw error with provided message', () => {
    const customErrorMessage = 'Custom error message';
    expect(() => throwError(customErrorMessage)).toThrow(customErrorMessage);
  });

  test('should throw error with default message if message is not provided', () => {
    expect(() => throwError()).toThrow('Oops!');
  });
});

describe('throwCustomError', () => {
  test('should throw custom error', () => {
    expect(() => throwCustomError()).toThrow(MyAwesomeError);
  });
});

describe('rejectCustomError', () => {
  test('should reject custom error', async () => {
    await expect(() => rejectCustomError()).rejects.toThrow(MyAwesomeError);
  });
});
