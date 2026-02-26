import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { OrderItems } from './order-item.entity';

@Entity()
export class Orders {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  address: string;

  @Column({ type: 'enum', enum: ['Pix', 'Cartão', 'Boleto'] })
  paymentType: 'Pix' | 'Cartão' | 'Boleto';

  @OneToMany(() => OrderItems, (item) => item.order, {
    cascade: true,
    eager: true,
  })
  items: OrderItems[];
}
