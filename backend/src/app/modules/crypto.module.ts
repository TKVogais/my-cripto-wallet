import { Module } from '@nestjs/common';
import { CryptoController } from '../controllers/crypto.controller';
import { CoinGeckoClient } from 'src/infra/http/coingecko.client';
import { GetAllCryptosUseCase } from 'src/aplication/use-cases/cryptos/get-all-cryptos.use-case';
import { TypeOrmCryptoRepository } from 'src/infra/database/typeorm/repositories/cryptos.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CryptoAssetOrmEntity } from 'src/infra/database/typeorm/models/cryptos.model';
import { CryptoSyncScheduler } from 'src/infra/scheduler/crypto-sync.scheduler';
import { AwesomeApiClient } from 'src/infra/http/awesomeapi.client';
import { RedisModule } from './cache.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([CryptoAssetOrmEntity]),
    RedisModule
  ],
  controllers: [CryptoController],
  providers: [
    CryptoSyncScheduler,
    CoinGeckoClient,
    AwesomeApiClient,
    GetAllCryptosUseCase,
    {
      provide: 'ICryptoRepository',
      useClass: TypeOrmCryptoRepository,
    },
  ],
  exports: [GetAllCryptosUseCase,
    {
      provide: 'ICryptoRepository',
      useClass: TypeOrmCryptoRepository,
    },
  ], // ✅ permite uso em outros módulos
})
export class CryptoModule { }
