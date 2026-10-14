import { Controller, Post, Body, Get, Param } from '@nestjs/common';
type CreateEncounterDto = { patient_id:string; type:string; reason?:string };
const DB:any = { encounters: [] };

@Controller('encounter')
export class EncounterController {
  @Post()
  create(@Body() dto:CreateEncounterDto) {
    const e = { id: crypto.randomUUID(), start_time: new Date().toISOString(), status:'in-progress', ...dto };
    DB.encounters.push(e);
    return e;
  }
  @Get(':id')
  get(@Param('id') id:string) {
    return DB.encounters.find((e:any)=>e.id===id) || null;
  }
}
