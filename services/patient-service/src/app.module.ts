import { AppController } from './app.controller';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PatientController } from './patient.controller';
import { PatientsService } from './patient.service';

@Module({ imports:[ConfigModule.forRoot({isGlobal:true})], controllers:[AppController, PatientController], providers:[PatientsService] })
export class AppModule {}
