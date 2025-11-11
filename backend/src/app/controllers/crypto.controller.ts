import { Controller, Get } from '@nestjs/common';
import { GetAllCryptosUseCase } from 'src/aplication/use-cases/cryptos/get-all-cryptos.use-case';

@Controller('cryptos')
export class CryptoController {
  constructor(private readonly getAll: GetAllCryptosUseCase) {}

  @Get('list')
  async findAll() {
    const cryptos = await this.getAll.execute();
    return cryptos;
  }
}
