import { Controller, Get } from '@nestjs/common';
@Controller()
export class AppController {
  @Get('/health')
  health() { return { ok: true, service: process.env.npm_package_name }; }
}
