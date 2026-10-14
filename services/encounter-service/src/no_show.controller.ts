import { Controller, Post, Body } from '@nestjs/common';
type Features = { hour:number; day_of_week:number; lead_time_hours:number; prior_no_shows:number };
@Controller('encounter')
export class NoShowController {
  @Post('predict-no-show')
  predict(@Body() f:Features) {
    // Tiny heuristic stub: later hours + short lead time + history => higher risk
    const score = Math.min(0.95, Math.max(0.05,
      0.1 + (f.hour >= 18 ? 0.15 : 0) + (f.lead_time_hours < 24 ? 0.25 : 0) + (f.prior_no_shows*0.2) + (f.day_of_week===6?0.1:0)
    ));
    return { probability: Number(score.toFixed(2)) };
  }
}
