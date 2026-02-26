import {
  Logger,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { ProductsRepository } from './products.repository';

@Injectable()
export class ProductsService {
  constructor(private repository: ProductsRepository) {}

  private readonly logger = new Logger(ProductsService.name);

  list() {
    try {
      return this.repository.findAll();
    } catch (error) {
      this.logger.error(
        'Erro ao listar produtos',
        error instanceof Error ? error.stack : String(error),
      );
      throw new InternalServerErrorException(
        'Não foi possível listar os produtos. Tente novamente.',
      );
    }
  }
}
