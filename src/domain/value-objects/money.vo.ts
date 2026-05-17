export class Money {
  constructor(public readonly cents: number) {
    this.validate();
  }

  private validate(): void {
    if (this.cents < 0) {
      throw new Error('Amount cannot be negative');
    }
  }

  toDecimal(): number {
    return this.cents / 100;
  }

  toFormattedString(): string {
    return (this.cents / 100).toFixed(2);
  }

  static fromDecimal(decimal: number): Money {
    return new Money(Math.round(decimal * 100));
  }

  equals(other: Money): boolean {
    return this.cents === other.cents;
  }

  add(other: Money): Money {
    return new Money(this.cents + other.cents);
  }

  subtract(other: Money): Money {
    return new Money(this.cents - other.cents);
  }
}
