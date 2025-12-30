import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../auth/admin.guard';

@Controller('products')
export class ProductsController {
  // Temporary in-memory products (replace with DB later)
  private products = [
    {
      id: 1,
      name: '9mm Pistol',
      price: 500,
      licenseRequired: true,
    },
    {
      id: 2,
      name: 'Shotgun',
      price: 900,
      licenseRequired: true,
    },
  ];

  // ✅ PUBLIC: GET ALL PRODUCTS
  @Get()
  getProducts() {
    return this.products;
  }

  // ✅ PUBLIC: GET PRODUCT BY ID
  @Get(':id')
  getProduct(@Param('id') id: string) {
    return this.products.find(
      (product) => product.id === Number(id),
    );
  }

  // 🔐 ADMIN ONLY: CREATE PRODUCT
  @Post()
  @UseGuards(JwtAuthGuard, AdminGuard)
  createProduct(@Body() body) {
    const newProduct = {
      id: this.products.length + 1,
      ...body,
    };

    this.products.push(newProduct);

    return {
      message: 'Product created (Admin only)',
      data: newProduct,
    };
  }
}
