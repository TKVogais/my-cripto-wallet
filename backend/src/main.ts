import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/modules/app.module';
import { CryptoSyncScheduler } from './infra/scheduler/crypto-sync.scheduler';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: [
      'http://localhost:3000'
    ]
  }
  )
  const scheduler = app.get(CryptoSyncScheduler);
  await scheduler.handleSyncJob(); // executa uma vez na inicialização
  await app.listen(4000);
}

bootstrap();
