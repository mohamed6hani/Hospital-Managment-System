import { Controller, Post, Body } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

type LoginDto = { username: string; role: 'admin'|'clinician'|'pharmacist'|'coder'|'registrar'; dept?: string; location?: string };

@Controller('auth')
export class AuthController {
  @Post('login')
  login(@Body() body: LoginDto) {
    const token = jwt.sign(
      { sub: body.username, role: body.role, dept: body.dept||'general', loc: body.location||'EG-CAI', attrs: { clearance: 'internal' } },
      process.env.JWT_SECRET || 'dev',
      { expiresIn: '8h' }
    );
    return { access_token: token };
  }

  @Post('verify')
  verify(@Body() { token }: { token: string }) {
    try { return { valid: true, payload: jwt.verify(token, process.env.JWT_SECRET || 'dev') }; }
    catch { return { valid: false }; }
  }
}
