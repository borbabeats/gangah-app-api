import { UseCase } from '../base.use-case';
import { ProductRepository } from '../../../domain/repositories/product.repository.interface';

export class DeleteProductUseCase implements UseCase<string, void> {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(id: string): Promise<void> {
    if (this.productRepository.softDelete) {
      await this.productRepository.softDelete(id);
    } else {
      // Fallback to hard delete if softDelete is not implemented
      await this.productRepository.delete(id);
    }
  }
}
