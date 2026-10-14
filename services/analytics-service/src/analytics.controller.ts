import { Controller, Get } from '@nestjs/common';
@Controller('analytics')
export class AnalyticsController {
  @Get('census')
  census() {
    // Stub: return static KPIs
    return { admissions_today: 5, inpatients: 12, revenue_today: 12345.67 };
  }
}
