import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import axios from 'axios';

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  intercept(ctx: ExecutionContext, next: CallHandler): Observable<any> {
    const req:any = ctx.switchToHttp().getRequest();
    const start = Date.now();
    return next.handle().pipe(tap(async (data) => {
      try {
        await axios.post(process.env.AUDIT_URL || 'http://audit-service:3000/audit', {
          service: 'patient-service',
          user_id: req.user?.sub || 'unknown',
          action: `${req.method} ${req.path}`,
          resource: 'patient',
          resource_id: data?.id,
          attrs: { ip: req.ip, ua: req.headers['user-agent'] },
          timestamp: new Date().toISOString()
        });
      } catch {}
    }));
  }
}
