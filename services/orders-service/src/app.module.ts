import { AppController } from './app.controller';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { OrdersController } from './orders.controller';
@Module({ imports:[ConfigModule.forRoot({isGlobal:true})], controllers:[AppController, OrdersController] })
export class AppModule {}
