import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { connect, StringCodec } from 'nats';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { logger: ['log','error','warn'] });
  await app.listen(Number(process.env.PORT || 3000));
  console.log('notification-service listening on :3000');
  try {
    const nc = await connect({ servers: process.env.NATS_URL || 'nats://localhost:4222' });
    const sc = StringCodec();
    const sub = nc.subscribe('patient.created');
    (async () => {
      for await (const m of sub) {
        const payload = JSON.parse(sc.decode(m.data));
        console.log('Notification: Welcome new patient', payload);
      }
    })();
  } catch (e) {
    console.error('NATS subscribe failed', e instanceof Error ? e.message : String(e));
  }
}
bootstrap();
