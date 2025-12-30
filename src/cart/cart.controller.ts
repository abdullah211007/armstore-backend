import { Controller, Get, Post, Delete, Body, Param, Req, UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('cart')
@UseGuards(JwtAuthGuard) // 🔐 protect all routes
export class CartController {
  constructor(private cartService: CartService) {}

  // GET /cart
  @Get()
  getCart(@Req() req) {
    const userId = req.user.id;
    return this.cartService.getCart(userId);
  }

  // POST /cart
  @Post()
  addToCart(@Req() req, @Body() item: any) {
    const userId = req.user.id;
    return this.cartService.addToCart(userId, item);
  }

  // DELETE /cart/:id
  @Delete(':id')
  removeFromCart(@Req() req, @Param('id') id: string) {
    const userId = req.user.id;
    return this.cartService.removeFromCart(userId, Number(id));
  }
}
