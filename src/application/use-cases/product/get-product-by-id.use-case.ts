import { UseCase } from '../base.use-case';
import { ProductRepository } from '../../../domain/repositories/product.repository.interface';
import { Product } from '../../../domain/entities/product.entity';

export class GetProductByIdUseCase implements UseCase<string, Product | null> {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(id: string): Promise<Product | null> {
    return await this.productRepository.findById(id);
  }
}
