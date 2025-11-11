export class Url {
  constructor(readonly value: string) {
    try {
      new URL(value);
    } catch {
      throw new Error('URL inválida');
    }
  }
}
