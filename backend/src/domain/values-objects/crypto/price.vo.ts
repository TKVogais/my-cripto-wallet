export class Price {
  constructor(private readonly _value: number) {
    if (_value < 0) throw new Error('Preço inválido');
  }

  get value(): number {
    return this._value || 0;
  }

  toJSON() {
    return this._value || 0;
  }
}
