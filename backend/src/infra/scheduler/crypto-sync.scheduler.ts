import { Inject, Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { CoinGeckoClient } from '../http/coingecko.client';
import { AwesomeApiClient } from '../http/awesomeapi.client';
import type { ICryptoRepository } from 'src/domain/contracts/crypto.contract';
import { CryptoMapper } from 'src/shared/crypto.mapper';
import { RedisService } from '../cache/redis.service';

@Injectable()
export class CryptoSyncScheduler {

  private readonly CACHE_KEY_CRYPTO = 'cryptos:list';
  private readonly CACHE_KEY_FIAT_CURRENCY = 'fiat-currency:list';
  private readonly TTL_SECONDS = 60 * 5; // 5 minutos
  private readonly logger = new Logger(CryptoSyncScheduler.name);

  constructor(
    private readonly getAllCryptos: CoinGeckoClient,
    private readonly getAllCoinsFiatCurrency: AwesomeApiClient,
    private readonly cache: RedisService,
    @Inject('ICryptoRepository')
    private readonly repoCryptos: ICryptoRepository
  ) { }

  // Executa a cada 5 minutos
  @Cron(CronExpression.EVERY_5_MINUTES)
  async handleSyncJob() {
    this.logger.log('⏳ Iniciando sincronização das criptos...');
    try {
      const [coingeckoData, awesomeapiData] = await Promise.all([
        await this.getAllCryptos.fetchMarketData(),
        await this.getAllCoinsFiatCurrency.fetchUsdToBrlRate()
      ])
      const cryptos = coingeckoData.map(CryptoMapper.fromApi);
      await this.repoCryptos.saveAll(cryptos)
      await this.cache.set(this.CACHE_KEY_FIAT_CURRENCY, awesomeapiData, this.TTL_SECONDS);
      this.logger.log('✅ Sincronização concluída com sucesso!');
      this.logger.log('✅ Carregando dados na cache!')
    } catch (error) {
      this.logger.error('❌ Erro ao sincronizar criptos', error);
    }
  }
}
