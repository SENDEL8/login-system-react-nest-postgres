import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() body: { nombre: string; email: string; password: string; roles: string[] }) {
    return this.authService.register(body.nombre, body.email, body.password, body.roles);
  }

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    const result = await this.authService.login(body.email, body.password);
    if (!result) {
      return { error: 'Credenciales inválidas' };
    }
    return result;
  }
}
