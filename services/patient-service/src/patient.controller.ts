import { Controller, Get, Post, Param, Body, UseGuards, UseInterceptors } from '@nestjs/common';
import { AbacGuard } from './abac.guard';
import { AuditInterceptor } from './audit.interceptor';
import { PatientsService } from './patient.service';

type CreatePatientDto = {
  mrn: string; national_id?: string;
  first_name?: string; last_name?: string;
  gender?: string; birth_date?: string;
  phone?: string; email?: string;
  address?: any; insurance?: any;
};

@Controller('patient')
@UseGuards(AbacGuard)
@UseInterceptors(AuditInterceptor)
export class PatientController {
  constructor(private svc: PatientsService) {}
  @Post()
  create(@Body() dto: CreatePatientDto) { return this.svc.create(dto); }
  @Get(':id')
  get(@Param('id') id:string) { return this.svc.get(id); }
  @Get('mrn/:mrn')
  getByMrn(@Param('mrn') mrn:string) { return this.svc.getByMrn(mrn); }
}
