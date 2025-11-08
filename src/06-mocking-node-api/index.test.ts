import { readFileAsynchronously, doStuffByTimeout, doStuffByInterval } from '.';
import fs from 'fs';
import fsPromises from 'fs/promises';
import path from 'path';

jest.mock('fs');
jest.mock('fs/promises');
jest.mock('path', () => ({
  ...jest.requireActual('path'),
  join: jest.fn(),
}));

const mockedJoin = path.join as jest.MockedFunction<typeof path.join>;
const mockedExistsSync = fs.existsSync as jest.MockedFunction<
  typeof fs.existsSync
>;
const mockedReadFile = fsPromises.readFile as jest.MockedFunction<
  typeof fsPromises.readFile
>;

beforeEach(() => jest.clearAllMocks());

describe('doStuffByTimeout', () => {
  beforeAll(() => jest.useFakeTimers());
  afterAll(() => jest.useRealTimers());

  test('should call callback only after timeout', () => {
    const callback = jest.fn();
    doStuffByTimeout(callback, 1000);
    jest.advanceTimersByTime(1000);
    expect(callback).toHaveBeenCalledTimes(1);
  });

  test('should execute callback after the correct timeout', () => {
    const callback = jest.fn();
    doStuffByTimeout(callback, 1000);
    jest.advanceTimersByTime(999);
    expect(callback).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalledTimes(1);
  });
});

describe('doStuffByInterval', () => {
  beforeAll(() => jest.useFakeTimers());
  afterAll(() => jest.useRealTimers());

  test('should call callback multiple times after multiple intervals', () => {
    const callback = jest.fn();
    doStuffByInterval(callback, 2000);
    jest.advanceTimersByTime(2000);
    expect(callback).toHaveBeenCalledTimes(1);
    jest.advanceTimersByTime(4000);
    expect(callback).toHaveBeenCalledTimes(3);
  });

  test('should execute callback only after each interval', () => {
    const callback = jest.fn();
    doStuffByInterval(callback, 2000);
    jest.advanceTimersByTime(1999);
    expect(callback).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalledTimes(1);
  });
});

describe('readFileAsynchronously', () => {
  test('should call join with pathToFile', async () => {
    mockedJoin.mockReturnValue('/mocked/path/file.txt');
    mockedExistsSync.mockReturnValue(false);
    await readFileAsynchronously('file.txt');
    expect(mockedJoin).toHaveBeenCalledWith(__dirname, 'file.txt');
  });

  test('should return null if file does not exist', async () => {
    mockedJoin.mockReturnValue('/mocked/path/file.txt');
    mockedExistsSync.mockReturnValue(false);
    const result = await readFileAsynchronously('file.txt');
    expect(result).toBeNull();
  });

  test('should return file content if file exists', async () => {
    mockedJoin.mockReturnValue('/mocked/path/file.txt');
    mockedExistsSync.mockReturnValue(true);
    mockedReadFile.mockResolvedValue(Buffer.from('mocked content'));
    const result = await readFileAsynchronously('file.txt');
    expect(result).toBe('mocked content');
  });
});
