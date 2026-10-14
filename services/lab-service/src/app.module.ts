import { AppController } from './app.controller';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LabController } from './lab.controller';
@Module({ imports:[ConfigModule.forRoot({isGlobal:true})], controllers:[AppController, LabController] })
export class AppModule {}
