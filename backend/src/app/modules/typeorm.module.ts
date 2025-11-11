import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CryptoAssetOrmEntity } from 'src/infra/database/typeorm/models/cryptos.model';
import { TypeOrmCryptoRepository } from 'src/infra/database/typeorm/repositories/cryptos.repository';

@Module({
  imports: [TypeOrmModule.forFeature([CryptoAssetOrmEntity])],
  providers: [TypeOrmCryptoRepository],
  exports: [TypeOrmCryptoRepository],
})
export class TypeOrmCryptoModule {}
