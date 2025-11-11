import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ICryptoRepository } from 'src/domain/contracts/crypto.contract';
import { CryptoAsset } from 'src/domain/entities/crypto-asset.entity';
import { CryptoAssetOrmEntity } from '../models/cryptos.model';
import { RedisService } from 'src/infra/cache/redis.service';

@Injectable()
export class TypeOrmCryptoRepository implements ICryptoRepository {
  private readonly logger = new Logger(TypeOrmCryptoRepository.name);
  private readonly CACHE_KEY = 'cryptos:list';
  private readonly TTL_SECONDS = 60 * 5; // 5 minutos

  constructor(
    @InjectRepository(CryptoAssetOrmEntity)
    private readonly repo: Repository<CryptoAssetOrmEntity>,
    private readonly cache: RedisService,
  ) { }

  async findAll(): Promise<CryptoAsset[]> {
    this.logger.log('✅ Sincronização concluída com sucesso!');

    const cached = await this.cache.get<CryptoAsset[]>(this.CACHE_KEY);
    if (cached) {
      this.logger.log('✅ Carregando dados da cache!');
      return cached.map(
        (c) =>
          new CryptoAsset(
            c.id,
            c.symbol,
            c.name,
            c.image,
            c.currentPrice,
            c.marketCap,
            c.marketCapRank,
            c.fullyDilutedValuation,
            c.totalVolume,
            c.high24h,
            c.low24h,
            c.priceChange24h,
            c.priceChangePercentage24h,
            c.marketCapChange24h,
            c.marketCapChangePercentage24h,
            c.circulatingSupply,
            c.totalSupply,
            c.maxSupply,
            c.ath,
            c.athChangePercentage,
            c.athDate,
            c.atl,
            c.atlChangePercentage,
            c.atlDate,
            c.lastUpdated,
          ),
      );
    }
    const data = await this.repo.find({
      order: {
        currentPrice: 'DESC', // DESC = do maior para o menor
      },
    });
    this.logger.log('✅ Carregando dados do Postgres!');
    await this.cache.set(this.CACHE_KEY, data, this.TTL_SECONDS);
    this.logger.log('✅ Sincronizando dados na cache!');

    return data.map(
      (c) =>
        new CryptoAsset(
          c.id,
          c.symbol,
          c.name,
          c.image,
          c.currentPrice,
          c.marketCap ?? 0,
          c.marketCapRank ?? 0,
          c.fullyDilutedValuation || 0,
          c.totalVolume ?? 0,
          c.high24h,
          c.low24h,
          c.priceChange24h,
          c.priceChangePercentage24h,
          c.marketCapChange24h,
          c.marketCapChangePercentage24h,
          c.circulatingSupply,
          c.totalSupply,
          c.maxSupply,
          c.ath,
          c.athChangePercentage,
          c.athDate,
          c.atl,
          c.atlChangePercentage,
          c.atlDate,
          c.lastUpdated,
        ),
    );
  }

  async findById(id: string): Promise<CryptoAsset | null> {
    const c = await this.repo.findOne({ where: { id } });
    if (!c) return null;

    return new CryptoAsset(
      c.id,
      c.symbol,
      c.name,
      c.image,
      c.currentPrice,
      c.marketCap,
      c.marketCapRank,
      c.fullyDilutedValuation,
      c.totalVolume,
      c.high24h,
      c.low24h,
      c.priceChange24h,
      c.priceChangePercentage24h,
      c.marketCapChange24h,
      c.marketCapChangePercentage24h,
      c.circulatingSupply,
      c.totalSupply,
      c.maxSupply,
      c.ath,
      c.athChangePercentage,
      c.athDate,
      c.atl,
      c.atlChangePercentage,
      c.atlDate,
      c.lastUpdated,
    );
  }

  async saveAll(cryptos: CryptoAsset[]): Promise<void> {
    const entities = cryptos.map((c: CryptoAsset) => ({
      id: c.id,
      symbol: c.symbol,
      name: c.name,
      image: c.image,
      currentPrice: c.currentPrice,
      marketCap: c.marketCap,
      marketCapRank: c.marketCapRank,
      fullyDilutedValuation: c.fullyDilutedValuation,
      totalVolume: c.totalVolume,
      high24h: c.high24h,
      low24h: c.low24h,
      priceChange24h: c.priceChange24h,
      priceChangePercentage24h: c.priceChangePercentage24h,
      marketCapChange24h: c.marketCapChange24h,
      marketCapChangePercentage24h: c.marketCapChangePercentage24h,
      circulatingSupply: c.circulatingSupply,
      totalSupply: c.totalSupply,
      maxSupply: c.maxSupply,
      ath: c.ath,
      athChangePercentage: c.athChangePercentage,
      athDate: c.athDate,
      atl: c.atl,
      atlChangePercentage: c.atlChangePercentage,
      atlDate: c.atlDate,
      lastUpdated: c.lastUpdated,
    }));

    await this.repo.upsert(entities, ['id']);
  }
}
