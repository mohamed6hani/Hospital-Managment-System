import { AppController } from './app.controller';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuditController } from './audit.controller';
@Module({ imports:[ConfigModule.forRoot({isGlobal:true})], controllers:[AppController, AuditController] })
export class AppModule {}
