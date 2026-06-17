import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Camiseta Gangah', description: 'Product name' })
  name: string;

  @ApiProperty({
    example: 'Camiseta oficial do Gangah',
    required: false,
    description: 'Product description',
  })
  description?: string;

  @ApiProperty({
    example: 'apparel',
    enum: ['apparel', 'accessories', 'drinkware'],
    description: 'Product category',
  })
  category: string;

  @ApiProperty({
    example: 8900,
    description: 'Price in cents',
  })
  price_cents: number;

  @ApiProperty({
    example: 'https://example.com/product.jpg',
    description: 'Product image URL',
  })
  image_url: string;

  @ApiProperty({
    example: true,
    required: false,
    description: 'Is product in stock',
  })
  in_stock?: boolean;
}
