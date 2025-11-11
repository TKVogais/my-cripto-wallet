export class Change {
  constructor(private readonly _value: number) {}

  get value(): number {
    return this._value|| 0;
  }

  get isPositive(): boolean {
    return this._value >= 0;
  }

  toJSON() {
    return this._value;
  }
}
