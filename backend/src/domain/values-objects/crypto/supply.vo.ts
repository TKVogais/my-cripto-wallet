export class Supply {
  constructor(
    readonly circulating: number,
    readonly total: number,
    readonly max: number,
  ) {}

  get isCapped(): boolean {
    return this.max > 0;
  }

  toJSON() {
    return {
      circulating: this.circulating,
      total: this.total,
      max: this.max,
    };
  }
}
