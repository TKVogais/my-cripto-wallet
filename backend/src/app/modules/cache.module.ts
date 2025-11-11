import { Module } from '@nestjs/common';
import { RedisService } from 'src/infra/cache/redis.service';

@Module({
  providers: [RedisService],
  exports: [RedisService],
})
export class RedisModule {}
