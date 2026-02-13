import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { Category, CreateCategoryDto, UpdateCategoryDto } from '../../../core/models/category.model';
import { ApiResponse, PaginatedResponse } from '../../../core/models/common.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private apiService = inject(ApiService);
  private endpoint = 'Categories';

  getCategories(
    pageNumber: number = 1,
    pageSize: number = 10,
    searchTerm?: string
  ): Observable<ApiResponse<PaginatedResponse<Category>>> {
    const params: any = {
      pageNumber: pageNumber.toString(),
      pageSize: pageSize.toString()
    };

    if (searchTerm) {
      params.searchTerm = searchTerm;
    }

    return this.apiService.get<ApiResponse<PaginatedResponse<Category>>>(this.endpoint, params);
  }

  getAllCategories(): Observable<ApiResponse<Category[]>> {
    return this.apiService.get<ApiResponse<Category[]>>(this.endpoint + '/all');
  }

  getCategoryById(id: number): Observable<ApiResponse<Category>> {
    return this.apiService.getById<ApiResponse<Category>>(this.endpoint, id);
  }

  createCategory(category: CreateCategoryDto): Observable<ApiResponse<Category>> {
    return this.apiService.post<ApiResponse<Category>>(this.endpoint, category);
  }

  updateCategory(id: number, category: UpdateCategoryDto): Observable<ApiResponse<Category>> {
    return this.apiService.put<ApiResponse<Category>>(this.endpoint, id, category);
  }

  deleteCategory(id: number): Observable<ApiResponse<void>> {
    return this.apiService.delete<ApiResponse<void>>(this.endpoint, id);
  }
}
