import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Orders } from './entities/orders.entity';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Orders) private readonly orderRepo: Repository<Orders>,
  ) {}

  private readonly logger = new Logger(OrdersService.name);

  async create(dto: CreateOrderDto) {
    try {
      const order = this.orderRepo.create({
        name: dto.name,
        email: dto.email,
        address: dto.address,
        paymentType: dto.paymentType,
        items: dto.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
        })),
      });

      return this.orderRepo.save(order);
    } catch (error) {
      this.logger.error(
        'Erro ao salvar pedido',
        error instanceof Error ? error.stack : String(error),
      );
      throw new InternalServerErrorException(
        'Não foi possível salvar o pedido. Tente novamente.',
      );
    }
  }

  async findOne(id: number): Promise<Orders> {
    let order: Orders | null;
    try {
      order = await this.orderRepo.findOne({
        where: { id },
        relations: ['items'],
      });
    } catch (error) {
      this.logger.error(
        'Erro ao encontrar pedido',
        error instanceof Error ? error.stack : String(error),
      );
      throw new InternalServerErrorException(
        `Não foi possível encontrar o pedido com id ${id}. Tente novamente.`,
      );
    }

    if (!order) {
      throw new NotFoundException(`Pedido com id ${id} não encontrado`);
    }

    return order;
  }
}
