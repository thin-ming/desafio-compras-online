import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Orders } from './orders.entity';

@Entity()
export class OrderItems {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  productId: number;

  @Column()
  quantity: number;

  @Column({ type: 'decimal' })
  price: number;

  @ManyToOne(() => Orders, (order) => order.items)
  order: Orders;
}
