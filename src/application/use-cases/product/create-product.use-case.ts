import { UseCase } from '../base.use-case';
import { ProductRepository } from '../../../domain/repositories/product.repository.interface';
import { Product } from '../../../domain/entities/product.entity';
import { ProductCategory } from '../../../domain/value-objects/product-category.enum';
import { Money } from '../../../domain/value-objects/money.vo';
import { CreateProductDto } from '../../dto/create-product.dto';
import { randomUUID } from 'crypto';

export class CreateProductUseCase implements UseCase<
  CreateProductDto,
  Product
> {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(input: CreateProductDto): Promise<Product> {
    const price = new Money(input.price_cents);
    const category = input.category as ProductCategory;

    const product = new Product(
      randomUUID(),
      input.name,
      category,
      price,
      input.image_url,
      input.description,
      input.in_stock ?? true,
    );

    return await this.productRepository.save(product);
  }
}
