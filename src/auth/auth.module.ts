import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtStrategy } from './jwt.strategy'; // 🔥 IMPORT STRATEGY

@Module({
  imports: [
    UsersModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController], // ✅ REQUIRED
  providers: [
    AuthService,
    JwtStrategy, // 🔥 THIS FIXES THE ERROR
  ],
  exports: [AuthService],
})
export class AuthModule {}
