import { Injectable } from '@nestjs/common';

@Injectable()
export class CartService {

  // Temporary in-memory cart (per user id)
  private carts = {};

  getCart(userId: number) {
    return this.carts[userId] || [];
  }

  addToCart(userId: number, item: any) {
    if (!this.carts[userId]) {
      this.carts[userId] = [];
    }
    this.carts[userId].push(item);
    return this.carts[userId];
  }

  removeFromCart(userId: number, itemId: number) {
    if (!this.carts[userId]) return [];
    this.carts[userId] = this.carts[userId].filter(
      (item) => item.id !== itemId,
    );
    return this.carts[userId];
  }
}
