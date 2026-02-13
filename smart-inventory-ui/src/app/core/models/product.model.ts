import { StockStatus } from './enums/stock-status.enum';

export interface Product {
  id: number;
  name: string;
  sku: string;
  description: string;
  price: number;
  quantity: number;
  lowStockAlertQuantity: number;
  overStockAlertQuantity: number;
  stockStatus: StockStatus;
  categoryId: number;
  categoryName?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateProductDto {
  name: string;
  sku: string;
  description: string;
  price: number;
  quantity: number;
  lowStockAlertQuantity: number;
  overStockAlertQuantity: number;
  categoryId: number;
}

export interface UpdateProductDto {
  name: string;
  sku: string;
  description: string;
  price: number;
  quantity: number;
  lowStockAlertQuantity: number;
  overStockAlertQuantity: number;
  categoryId: number;
}
