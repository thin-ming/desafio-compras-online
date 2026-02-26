import { OrderPayload } from "../types/order";

export async function getProducts() {
  const response = await fetch('/api/products');

  if (!response.ok) {
    throw new Error("Erro ao buscar produtos");
  }

  return response.json();
}

export async function postOrders(payload: OrderPayload) {
  try {
    const response = await fetch('/api/orders', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Erro ao enviar pedido");
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}