import { AppController } from './app.controller';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { NotificationController } from './notification.controller';
@Module({ imports:[ConfigModule.forRoot({isGlobal:true})], controllers:[AppController, NotificationController] })
export class AppModule {}
