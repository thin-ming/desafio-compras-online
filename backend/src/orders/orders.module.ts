import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';

import { Orders } from './entities/orders.entity';
import { OrderItems } from './entities/order-item.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Orders, OrderItems])],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}
