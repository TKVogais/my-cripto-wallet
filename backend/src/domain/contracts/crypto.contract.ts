import { CryptoAsset } from '../entities/crypto-asset.entity';

export interface ICryptoRepository {
  findAll(): Promise<CryptoAsset[]>;
  findById(id: string): Promise<CryptoAsset | null>;
  saveAll(cryptos: CryptoAsset[]): Promise<void>
}
