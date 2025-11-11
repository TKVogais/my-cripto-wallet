import { Module } from '@nestjs/common';
import { CryptoModule } from './crypto.module';
import { DatabaseModule } from './db.module';
import { ScheduleModule } from '@nestjs/schedule';
import { RedisModule } from './cache.module';
import { CryptoController } from '../controllers/crypto.controller';
import { HealthController } from '../controllers/health.controller';

@Module({
  imports: [
    CryptoModule,
    DatabaseModule,
    ScheduleModule.forRoot(),
    RedisModule
  ],
  controllers: [
    CryptoController,
    HealthController
  ]
})
export class AppModule { }
