import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductRepository } from '../../../domain/repositories/product.repository.interface';
import { Product } from '../../../domain/entities/product.entity';
import { ProductCategory } from '../../../domain/value-objects/product-category.enum';
import { Money } from '../../../domain/value-objects/money.vo';
import { ProductTypeOrmEntity } from '../mysql/entities/product.typeorm.entity';

@Injectable()
export class ProductRepositoryImpl implements ProductRepository {
  constructor(
    @InjectRepository(ProductTypeOrmEntity)
    private readonly typeOrmRepository: Repository<ProductTypeOrmEntity>,
  ) {}

  async findById(id: string): Promise<Product | null> {
    const entity = await this.typeOrmRepository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findAll(): Promise<Product[]> {
    const entities = await this.typeOrmRepository.find({
      withDeleted: false,
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async save(entity: Product): Promise<Product> {
    const typeOrmEntity = this.toTypeOrm(entity);
    const saved = await this.typeOrmRepository.save(typeOrmEntity);
    return this.toDomain(saved);
  }

  async delete(id: string): Promise<void> {
    await this.typeOrmRepository.delete(id);
  }

  async softDelete(id: string): Promise<void> {
    await this.typeOrmRepository.softDelete(id);
  }

  async exists(id: string): Promise<boolean> {
    const count = await this.typeOrmRepository.count({ where: { id } });
    return count > 0;
  }

  async findByCategory(category: ProductCategory): Promise<Product[]> {
    const entities = await this.typeOrmRepository.find({
      where: { category: category },
      withDeleted: false,
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findInStock(): Promise<Product[]> {
    const entities = await this.typeOrmRepository.find({
      where: { in_stock: true },
      withDeleted: false,
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findOutOfStock(): Promise<Product[]> {
    const entities = await this.typeOrmRepository.find({
      where: { in_stock: false },
      withDeleted: false,
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findAllPaginated(
    page: number,
    limit: number,
    sortBy: string = 'created_at',
    sortOrder: 'ASC' | 'DESC' = 'DESC',
  ): Promise<{ data: Product[]; total: number }> {
    const skip = (page - 1) * limit;

    const [entities, total] = await this.typeOrmRepository.findAndCount({
      skip,
      take: limit,
      order: { [sortBy]: sortOrder },
      withDeleted: false,
    });

    return {
      data: entities.map((entity) => this.toDomain(entity)),
      total,
    };
  }

  private toDomain(entity: ProductTypeOrmEntity): Product {
    return new Product(
      entity.id,
      entity.name,
      entity.category as ProductCategory,
      new Money(entity.price_cents),
      entity.image_url || '',
      entity.description || undefined,
      entity.in_stock,
      entity.created_at,
      undefined,
      entity.deleted_at,
    );
  }

  private toTypeOrm(domain: Product): ProductTypeOrmEntity {
    const entity = new ProductTypeOrmEntity();
    entity.id = domain.id;
    entity.name = domain.name;
    entity.description = domain.description || null;
    entity.category = domain.category;
    entity.price_cents = domain.price.cents;
    entity.image_url = domain.imageUrl || null;
    entity.in_stock = domain.inStock;
    entity.created_at = domain.createdAt;
    return entity;
  }
}
