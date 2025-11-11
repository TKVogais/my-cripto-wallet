export class FiatCurrency {
  constructor(
    public code: string,
    public codein: string,
    public name: string,
    public high: number,
    public low: number,
    public varBid: string,
    public pctChange: string,
    public bid: string,
    public ask: string,
    public timestamp: string,
    public create_date: string,
  ) {}
}
