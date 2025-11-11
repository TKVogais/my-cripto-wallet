import { CryptoAsset } from 'src/domain/entities/crypto-asset.entity';

export class CryptoMapper {
  static fromApi(data: any): CryptoAsset {
    return new CryptoAsset(
      data.id,
      data.symbol,
      data.name,
      data.image,
      data.current_price ?? null,
      data.market_cap ?? null,
      data.market_cap_rank ?? null,
      data.fully_diluted_valuation ?? null,
      data.total_volume ?? null,
      data.high_24h ?? null,
      data.low_24h ?? null,
      data.price_change_24h ?? null,
      data.price_change_percentage_24h ?? null,
      data.market_cap_change_24h ?? null,
      data.market_cap_change_percentage_24h ?? null,
      data.circulating_supply ?? null,
      data.total_supply ?? null,
      data.max_supply ?? null,
      data.ath ?? null,
      data.ath_change_percentage ?? null,
      data.ath_date ? new Date(data.ath_date) : null,
      data.atl ?? null,
      data.atl_change_percentage ?? null,
      data.atl_date ? new Date(data.atl_date) : null,
      data.last_updated ? new Date(data.last_updated) : null,
    );
  }
}
