import { Controller, Post, Body, Get, Param } from '@nestjs/common';
type CreateOrderDto = { patient_id:string; encounter_id?:string; order_type:'lab'|'imaging'|'medication'; code?:string; details?:any };
const DB:any = { orders: [] };

@Controller('orders')
export class OrdersController {
  @Post()
  create(@Body() dto:CreateOrderDto) {
    const o = { id: crypto.randomUUID(), status:'requested', created_at:new Date().toISOString(), ...dto };
    DB.orders.push(o);
    return o;
  }
  @Get(':id')
  get(@Param('id') id:string) {
    return DB.orders.find((o:any)=>o.id===id) || null;
  }
}
