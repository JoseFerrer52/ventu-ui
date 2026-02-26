// models.ts (Fragmento esencial)

// 🔑 La interfaz que retorna cada item de la lista de ventas por cobrar
export interface SaleReceivableModel {
  saleReceivableId: number;
  debtStatus: string;
  saleStatus: boolean;
  saleReceivableDate: string;
  receivableDescription: string;
  additionaNote: string;
  debtAmount: number;
  // 🛑 Deberás añadir aquí cualquier ID necesario para la vista de detalle
  // Por ejemplo, el ID del cliente o de la venta original si se necesita
  // customerId: number;
  // originalSaleId: number;
}

// La interfaz que devuelve tu hook o API para esta vista


export interface SaleReceivableDetails {
    saleReceivableId:number;
  transactionId: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerAddress: string;
  alias: string;
  itemQuantity: number;
  productImage: string;
  productName: string;
  productDescription: string;
  saleType: string;
  saleTypeId: number;
  status: string;
  date: string;
  description: string;
  additionalNote: string;
  amount: number;
}
