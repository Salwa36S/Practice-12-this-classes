// Task 3: bank-account
// Protect the data: only the methods can change it.
//
// - owner is a readonly field from the constructor.
// - The money and the number of operations are private fields.
// - deposit(amount) adds money. withdraw(amount) returns false when there is not enough money.
// - balance and operations are getters. Only successful actions are operations.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// false
// true
// Ana
// 60
// 3

// Write the class BankAccount here.
class BankAccount {
  private money: number = 0;
  private numOperations: number = 0;
  constructor(readonly owner: string) {}
  deposit(amount: number) {
    this.money = this.money + amount;
    this.numOperations++;
  }
  withdraw(amount: number) {
    if (amount <= this.money) {
      this.money = this.money - amount;
      this.numOperations++;
      return true;
    }
    return false;
  }
  get balance() {
    return this.money;
  }
  get operations() {
    return this.numOperations;
  }
}
const account = new BankAccount("Ana");

account.deposit(50);
account.deposit(30);

console.log(account.withdraw(100));
console.log(account.withdraw(20));
console.log(account.owner);
console.log(account.balance);
console.log(account.operations);
