import { Controller, Post, Body } from '@nestjs/common';
type EnterResultDto = { order_id:string; specimen_barcode:string; result:any };
const DB:any = { results: [] };

@Controller('lab')
export class LabController {
  @Post('result')
  enter(@Body() dto:EnterResultDto) {
    const r = { id: crypto.randomUUID(), verified_by:'lab.user', verified_at: new Date().toISOString(), ...dto };
    DB.results.push(r);
    return r;
  }
}
