import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { Product, CreateProductDto, UpdateProductDto } from '../../../core/models/product.model';
import { ApiResponse, PaginatedResponse } from '../../../core/models/common.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiService = inject(ApiService);
  private endpoint = 'Products';

  getProducts(
    pageNumber: number = 1,
    pageSize: number = 10,
    searchTerm?: string,
    stockStatus?: string
  ): Observable<ApiResponse<PaginatedResponse<Product>>> {
    const params: any = {
      pageNumber: pageNumber.toString(),
      pageSize: pageSize.toString()
    };

    if (searchTerm) {
      params.searchTerm = searchTerm;
    }

    if (stockStatus) {
      params.stockStatus = stockStatus;
    }

    return this.apiService.get<ApiResponse<PaginatedResponse<Product>>>(this.endpoint, params);
  }

  getProductById(id: number): Observable<ApiResponse<Product>> {
    return this.apiService.getById<ApiResponse<Product>>(this.endpoint, id);
  }

  createProduct(product: CreateProductDto): Observable<ApiResponse<Product>> {
    return this.apiService.post<ApiResponse<Product>>(this.endpoint, product);
  }

  updateProduct(id: number, product: UpdateProductDto): Observable<ApiResponse<Product>> {
    return this.apiService.put<ApiResponse<Product>>(this.endpoint, id, product);
  }

  deleteProduct(id: number): Observable<ApiResponse<void>> {
    return this.apiService.delete<ApiResponse<void>>(this.endpoint, id);
  }
}
