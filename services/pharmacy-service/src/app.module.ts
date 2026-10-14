import { AppController } from './app.controller';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PharmacyController } from './pharmacy.controller';
@Module({ imports:[ConfigModule.forRoot({isGlobal:true})], controllers:[AppController, PharmacyController] })
export class AppModule {}
