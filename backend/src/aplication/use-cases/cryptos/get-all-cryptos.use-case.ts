import { Injectable, Inject } from '@nestjs/common';
import type { ICryptoRepository } from 'src/domain/contracts/crypto.contract';
import { CryptoAsset } from 'src/domain/entities/crypto-asset.entity';
import { FiatCurrency } from 'src/domain/entities/fiat-currency';
import { RedisService } from 'src/infra/cache/redis.service';

@Injectable()
export class GetAllCryptosUseCase {
  constructor(
    @Inject('ICryptoRepository')
    private readonly repo: ICryptoRepository,
    private readonly cache: RedisService
  ) { }

  async execute() {

    const [criptos, fiatCurrency] = await Promise.all([
      await this.repo.findAll(),
      await this.cache.get<FiatCurrency>("fiat-currency:list")
    ])

    return {
      criptos,
      fiatCurrency
    }
  }
}
