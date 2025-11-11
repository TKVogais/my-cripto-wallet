import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('crypto_assets')
export class CryptoAssetOrmEntity {
  @PrimaryColumn()
  id: string;

  @Column()
  symbol: string;

  @Column()
  name: string;

  @Column()
  image: string;

  @Column('double precision', { name: 'current_price', nullable: true })
  currentPrice: number | null;

  @Column('double precision', { name: 'market_cap', nullable: true })
  marketCap: number | null;

  @Column('int', { name: 'market_cap_rank', nullable: true })
  marketCapRank: number | null;

  @Column('double precision', { name: 'fully_diluted_valuation', nullable: true })
  fullyDilutedValuation: number | null;

  @Column('double precision', { name: 'total_volume', nullable: true })
  totalVolume: number | null;

  @Column('double precision', { name: 'high_24h', nullable: true })
  high24h: number | null;

  @Column('double precision', { name: 'low_24h', nullable: true })
  low24h: number | null;

  @Column('double precision', { name: 'price_change_24h', nullable: true })
  priceChange24h: number | null;

  @Column('double precision', { name: 'price_change_percentage_24h', nullable: true })
  priceChangePercentage24h: number | null;

  @Column('double precision', { name: 'market_cap_change_24h', nullable: true })
  marketCapChange24h: number | null;

  @Column('double precision', { name: 'market_cap_change_percentage_24h', nullable: true })
  marketCapChangePercentage24h: number | null;

  @Column('double precision', { name: 'circulating_supply', nullable: true })
  circulatingSupply: number | null;

  @Column('double precision', { name: 'total_supply', nullable: true })
  totalSupply: number | null;

  @Column('double precision', { name: 'max_supply', nullable: true })
  maxSupply: number | null;

  @Column('double precision', { nullable: true })
  ath: number | null;

  @Column('double precision', { name: 'ath_change_percentage', nullable: true })
  athChangePercentage: number | null;

  @Column({ name: 'ath_date', type: 'timestamp', nullable: true })
  athDate: Date | null;

  @Column('double precision', { nullable: true })
  atl: number | null;

  @Column('double precision', { name: 'atl_change_percentage', nullable: true })
  atlChangePercentage: number | null;

  @Column({ name: 'atl_date', type: 'timestamp', nullable: true })
  atlDate: Date | null;

  @Column({ type: 'json', nullable: true })
  roi: Record<string, any> | null;

  @Column({ type: 'timestamp', name: 'last_updated', nullable: true })
  lastUpdated: Date | null;
}
