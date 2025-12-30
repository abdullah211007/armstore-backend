import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // LOGIN – returns JWT token
  @Post('login')
  login(@Body() body: any) {
    return this.authService.login(body);
  }

  // LOGOUT – stateless (frontend handles token removal)
  @Post('logout')
  logout() {
    return { message: 'Logged out successfully' };
  }
}
