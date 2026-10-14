import { Controller, Get, Post, Body } from '@nestjs/common';
type MedDto = { rx_code:string; name:string; form?:string; strength?:string; stock?:number; expiry_date?:string };
const DB:any = { meds: [] };

@Controller('pharmacy')
export class PharmacyController {
  @Post('formulary')
  add(@Body() dto:MedDto) {
    const found = DB.meds.find((m:any)=>m.rx_code===dto.rx_code);
    if (found) return Object.assign(found, dto);
    DB.meds.push(dto); return dto;
  }
  @Post('dispense')
  dispense(@Body() { rx_code, qty }:{rx_code:string; qty:number}) {
    const m = DB.meds.find((x:any)=>x.rx_code===rx_code);
    if (!m) return { error: 'not found' };
    m.stock = Math.max(0, (m.stock||0) - qty);
    return { ok:true, stock:m.stock };
  }
  @Get('expiry-alerts')
  alerts() {
    const soon = new Date(); soon.setMonth(soon.getMonth()+1);
    return DB.meds.filter((m:any)=>m.expiry_date && new Date(m.expiry_date) < soon);
  }
}
