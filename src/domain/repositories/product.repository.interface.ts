import { BaseRepository } from './base.repository.interface';
import { Product } from '../entities/product.entity';
import { ProductCategory } from '../value-objects/product-category.enum';

export interface ProductRepository extends BaseRepository<Product> {
  findByCategory(category: ProductCategory): Promise<Product[]>;
  findInStock(): Promise<Product[]>;
  findOutOfStock(): Promise<Product[]>;
  findAllPaginated(
    page: number,
    limit: number,
    sortBy?: string,
    sortOrder?: 'ASC' | 'DESC',
  ): Promise<{ data: Product[]; total: number }>;
}
