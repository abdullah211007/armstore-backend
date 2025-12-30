import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../auth/admin.guard';

@UseGuards(JwtAuthGuard, AdminGuard) // 🔐 Apply to all routes
@Controller('admin')
export class AdminController {

  // 📊 Dashboard statistics
  @Get('stats')
  getStats() {
    return {
      users: 120,
      orders: 45,
      products: 12,
    };
  }

  // 👥 User management
  @Get('users')
  getUsers() {
    return [
      {
        id: 1,
        email: 'user@test.com',
        is_verified: true,
      },
      {
        id: 2,
        email: 'new@test.com',
        is_verified: false,
      },
    ];
  }

  // 📦 Order management
  @Get('orders')
  getOrders() {
    return [
      {
        id: 1,
        total: 1200,
        status: 'Pending',
      },
      {
        id: 2,
        total: 900,
        status: 'Approved',
      },
    ];
  }
}
