import { Product } from './product.entity';

export class ProductsRepository {
  async findAll(): Promise<Product[]> {
    const response = await fetch('https://fakestoreapi.com/products');
    const data = (await response.json()) as Array<{
      id: number;
      title: string;
      description: string;
      price: number;
      image: string;
    }>;
    return data.map(
      (item) =>
        new Product(
          item.id,
          item.title,
          item.description,
          item.price,
          Math.floor(Math.random() * 100),
          item.image,
        ),
    );
  }
}
