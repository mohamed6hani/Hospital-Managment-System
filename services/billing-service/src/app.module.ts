import { AppController } from './app.controller';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BillingController } from './billing.controller';
@Module({ imports:[ConfigModule.forRoot({isGlobal:true})], controllers:[AppController, BillingController] })
export class AppModule {}
