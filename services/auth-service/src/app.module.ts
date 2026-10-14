import { AppController } from './app.controller';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthController } from './auth.controller';

@Module({ imports:[ConfigModule.forRoot({isGlobal:true})], controllers:[AppController, AuthController] })
export class AppModule {}
