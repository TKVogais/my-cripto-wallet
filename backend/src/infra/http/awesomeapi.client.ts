import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { CurrencyDto } from 'src/aplication/dtos/awesomeapi/currency.dto';

@Injectable()
export class AwesomeApiClient {
  private readonly logger = new Logger(AwesomeApiClient.name);
  private readonly baseUrl = 'https://economia.awesomeapi.com.br/json';

  async fetchUsdToBrlRate(): Promise<CurrencyDto> {
    try {
      const { data } = await axios.get(`${this.baseUrl}/last/USD-BRL`);
      return data as CurrencyDto;
    } catch (error) {
      this.logger.error('Erro ao buscar taxa de câmbio na AwesomeAPI');
      throw error;
    }
  }
}
