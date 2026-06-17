import { UseCase } from '../base.use-case';
import { ProductRepository } from '../../../domain/repositories/product.repository.interface';
import { Product } from '../../../domain/entities/product.entity';
import { PaginationDto } from '../../dto/pagination.dto';
import { PaginatedResponseDto } from '../../dto/pagination.dto';

export class GetAllProductsUseCase implements UseCase<
  PaginationDto,
  PaginatedResponseDto<Product>
> {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(input: PaginationDto): Promise<PaginatedResponseDto<Product>> {
    const {
      page = 1,
      limit = 10,
      sortBy = 'created_at',
      sortOrder = 'DESC',
    } = input;

    const { data, total } = await this.productRepository.findAllPaginated(
      page,
      limit,
      sortBy,
      sortOrder,
    );

    return new PaginatedResponseDto<Product>(data, page, limit, total);
  }
}
