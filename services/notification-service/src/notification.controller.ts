import { Controller, Post, Body } from '@nestjs/common';
type NotifyDto = { to:string; channel:'sms'|'email'|'push'; message:string };
@Controller('notify')
export class NotificationController {
  @Post()
  send(@Body() dto:NotifyDto) { return { queued:true, id: Date.now().toString(), ...dto }; }
}
