export interface OrderPayload {
  name: string;
  email: string;
  address: string;
  paymentType: string;
  items: {
    productId: number;
    quantity: number;
    price: number;
  }[];
}