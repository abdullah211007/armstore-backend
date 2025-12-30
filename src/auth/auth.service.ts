import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
  ) {}

  async login(body: { email: string; password: string }) {
    const email = body.email.trim();     // 🔑 IMPORTANT
    const password = body.password.trim();

    console.log('LOGIN EMAIL:', email);
    console.log('LOGIN PASSWORD:', password);

    const user = await this.usersService.findByEmail(email);

    console.log('DB USER:', user);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    // 🔓 TEMPORARILY REMOVE VERIFICATION BLOCK
    // if (!user.is_verified) {
    //   throw new UnauthorizedException('User not verified');
    // }

    // 🔐 STRICT PASSWORD CHECK
    if (String(user.password) !== String(password)) {
      throw new UnauthorizedException('Invalid password');
    }

    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    const token = this.jwtService.sign(payload);

    return { access_token: token };
  }
}
