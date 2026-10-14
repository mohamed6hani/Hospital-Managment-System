import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AbacGuard implements CanActivate {
  canActivate(ctx: ExecutionContext): boolean {
    const req = ctx.switchToHttp().getRequest();
    const auth = req.headers['authorization'];
    if (!auth) throw new ForbiddenException('No token');
    const token = auth.replace('Bearer ', '');
    let payload:any;
    try { payload = jwt.verify(token, process.env.JWT_SECRET || 'dev'); }
    catch { throw new ForbiddenException('Invalid token'); }
    // Simple ABAC: clinicians can read; registrars write patients; admin all
    const role = payload.role;
    const method = req.method.toUpperCase();
    if (role === 'admin') return true;
    if (role === 'registrar' && ['GET','POST','PUT','PATCH'].includes(method)) return true;
    if (role === 'clinician' && ['GET'].includes(method)) return true;
    throw new ForbiddenException('ABAC denied');
  }
}
