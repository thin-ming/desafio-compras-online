import {
  IsString,
  IsEmail,
  IsEnum,
  IsArray,
  ValidateNested,
  IsNumber,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

class OrderItemDto {
  @IsNumber()
  productId: number;

  @IsNumber()
  @Min(1, { message: 'A quantidade deve ser pelo menos 1' })
  quantity: number;

  @IsNumber()
  price: number;
}

export class CreateOrderDto {
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  address: string;

  @IsEnum(['Pix', 'Cartão', 'Boleto'], {
    message: 'Forma de pagamento inválida',
  })
  paymentType: 'Pix' | 'Cartão' | 'Boleto';

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];
}
