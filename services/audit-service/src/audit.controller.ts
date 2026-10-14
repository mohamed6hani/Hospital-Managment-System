import { Controller, Post, Body } from '@nestjs/common';
import axios from 'axios';
@Controller('audit')
export class AuditController {
  @Post()
  async log(@Body() body:any) {
    const osUrl = process.env.OPENSEARCH_URL || 'http://localhost:9200';
    try {
      await axios.post(`${osUrl}/hms-audit/_doc`, body);
    } catch(e) {
      console.error('OpenSearch push failed', e instanceof Error ? e.message : String(e));
    }
    return { ok: true };
  }
}
