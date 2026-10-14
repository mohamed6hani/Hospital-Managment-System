import { Controller, Post, Body } from '@nestjs/common';
type ChargeDto = { patient_id:string; encounter_id?:string; code:string; amount:number; description?:string };
const DB:any = { charges: [] };

@Controller('billing')
export class BillingController {
  @Post('charge')
  add(@Body() dto:ChargeDto) {
    const c = { id: crypto.randomUUID(), created_at:new Date().toISOString(), ...dto };
    DB.charges.push(c);
    return c;
  }
}
