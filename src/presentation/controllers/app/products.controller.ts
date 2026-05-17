import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('app')
@Controller('app/products')
export class AppProductsController {
  @Get()
  @ApiOperation({ summary: 'Get all products' })
  @ApiResponse({ status: 200, description: 'Products retrieved successfully' })
  async findAll() {
    // TODO: Implement get all products use case
    return { message: 'Get all products' };
  }

  @Get('category/:category')
  @ApiOperation({ summary: 'Get products by category' })
  @ApiResponse({ status: 200, description: 'Products by category retrieved successfully' })
  async findByCategory(@Param('category') category: string) {
    // TODO: Implement get products by category use case
    return { message: 'Get products by category', category };
  }
}
