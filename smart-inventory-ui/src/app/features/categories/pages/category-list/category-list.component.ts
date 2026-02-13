import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';

import { Category } from '../../../../core/models/category.model';
import { ApiResponse, PaginatedResponse } from '../../../../core/models/common.model';
import { NotificationService } from '../../../../core/services/notification.service';
import { CategoryFormComponent } from '../../components/category-form/category-form.component';
import { DeleteConfirmDialogComponent } from '../../../../shared/components/delete-confirm-dialog/delete-confirm-dialog.component';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule,
    MatDialogModule
  ],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.scss'
})
export class CategoryListComponent implements OnInit {
  private categoryService = inject(CategoryService);
  private notificationService = inject(NotificationService);
  private dialog = inject(MatDialog);

  categories = signal<Category[]>([]);
  displayedColumns = ['name', 'description', 'actions'];
  totalCount = signal(0);
  pageNumber = signal(1);
  pageSize = signal(10);
  searchTerm = '';

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService
      .getCategories(this.pageNumber(), this.pageSize(), this.searchTerm || undefined)
      .subscribe({
        next: (response: ApiResponse<PaginatedResponse<Category>>) => {
          this.categories.set(response.data.items);
          this.totalCount.set(response.data.totalCount);
        },
        error: () => {
          this.notificationService.showError('Failed to load categories');
        }
      });
  }

  search(): void {
    this.pageNumber.set(1);
    this.loadCategories();
  }

  onPageChange(event: PageEvent): void {
    this.pageNumber.set(event.pageIndex + 1);
    this.pageSize.set(event.pageSize);
    this.loadCategories();
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(CategoryFormComponent, {
      width: '500px',
      data: { isEdit: false }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadCategories();
      }
    });
  }

  openEditDialog(category: Category): void {
    const dialogRef = this.dialog.open(CategoryFormComponent, {
      width: '500px',
      data: { isEdit: true, category }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadCategories();
      }
    });
  }

  deleteCategory(category: Category): void {
    const dialogRef = this.dialog.open(DeleteConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete Category',
        message: `Are you sure you want to delete "${category.name}"?`
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.categoryService.deleteCategory(category.id).subscribe({
          next: () => {
            this.notificationService.showSuccess('Category deleted successfully');
            this.loadCategories();
          },
          error: () => {
            this.notificationService.showError('Failed to delete category');
          }
        });
      }
    });
  }
}
