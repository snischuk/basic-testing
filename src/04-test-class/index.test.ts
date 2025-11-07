import {
  getBankAccount,
  InsufficientFundsError,
  SynchronizationFailedError,
  TransferFailedError,
} from '.';

describe('BankAccount', () => {
  test('should create account with initial balance', () => {
    const account = getBankAccount(100);
    expect(account.getBalance()).toBe(100);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const account = getBankAccount(50);
    expect(() => account.withdraw(100)).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring more than balance', () => {
    const account1 = getBankAccount(50);
    const account2 = getBankAccount(100);
    expect(() => account1.transfer(100, account2)).toThrow(
      InsufficientFundsError,
    );
  });

  test('should throw error when transferring to the same account', () => {
    const account = getBankAccount(50);
    expect(() => account.transfer(100, account)).toThrow(TransferFailedError);
  });

  test('should deposit money', () => {
    const account = getBankAccount(50);
    account.deposit(100);
    expect(account.getBalance()).toBe(150);
  });

  test('should withdraw money', () => {
    const account = getBankAccount(50);
    account.withdraw(40);
    expect(account.getBalance()).toBe(10);
  });

  test('should transfer money', () => {
    const account1 = getBankAccount(50);
    const account2 = getBankAccount(100);
    account1.transfer(40, account2);
    expect(account1.getBalance()).toBe(10);
    expect(account2.getBalance()).toBe(140);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    const account = getBankAccount(50);
    const fetchSpy = jest.spyOn(account, 'fetchBalance').mockResolvedValue(42);
    const balance = await account.fetchBalance();
    expect(balance).toBe(42);
    fetchSpy.mockRestore();
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const account = getBankAccount(50);
    const fetchBalanceSpy = jest
      .spyOn(account, 'fetchBalance')
      .mockResolvedValue(75);
    await account.synchronizeBalance();
    expect(fetchBalanceSpy).toHaveBeenCalled();
    expect(account.getBalance()).toBe(75);
    fetchBalanceSpy.mockRestore();
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const account = getBankAccount(50);
    const fetchBalanceSpy = jest
      .spyOn(account, 'fetchBalance')
      .mockResolvedValue(null);
    await expect(account.synchronizeBalance()).rejects.toThrow(
      SynchronizationFailedError,
    );
    expect(fetchBalanceSpy).toHaveBeenCalled();
    fetchBalanceSpy.mockRestore();
  });
});
