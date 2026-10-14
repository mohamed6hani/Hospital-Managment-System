import { AppController } from './app.controller';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EncounterController } from './encounter.controller';
import { NoShowController } from './no_show.controller';
@Module({ imports:[ConfigModule.forRoot({isGlobal:true})], controllers:[AppController, EncounterController, NoShowController] })
export class AppModule {}
