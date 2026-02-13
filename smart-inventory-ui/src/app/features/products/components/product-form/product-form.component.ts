import { Component, Inject, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

import { CategoryService } from '../../../categories/services/category.service';
import { Product, CreateProductDto, UpdateProductDto } from '../../../../core/models/product.model';
import { Category } from '../../../../core/models/category.model';
import { NotificationService } from '../../../../core/services/notification.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule
  ],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})
export class ProductFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private notificationService = inject(NotificationService);
  private dialogRef = inject(MatDialogRef<ProductFormComponent>);

  productForm!: FormGroup;
  categories = signal<Category[]>([]);
  isSubmitting = signal(false);

  constructor(@Inject(MAT_DIALOG_DATA) public data: { isEdit: boolean; product?: Product }) {}

  ngOnInit(): void {
    this.loadCategories();
    this.initForm();
  }

  loadCategories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (res) => {
        this.categories.set(res.data);
      },
      error: () => {
        this.notificationService.showError('Failed to load categories');
      }
    });
  }

  initForm(): void {
    this.productForm = this.fb.group({
      name: [this.data.product?.name || '', [Validators.required, Validators.minLength(2)]],
      sku: [this.data.product?.sku || '', Validators.required],
      description: [this.data.product?.description || '', Validators.required],
      price: [this.data.product?.price || 0, [Validators.required, Validators.min(0.01)]],
      quantity: [this.data.product?.quantity || 0, [Validators.required, Validators.min(0)]],
      lowStockAlertQuantity: [this.data.product?.lowStockAlertQuantity || 0, [Validators.required, Validators.min(0)]],
      overStockAlertQuantity: [this.data.product?.overStockAlertQuantity || 0, [Validators.required, Validators.min(0)]],
      categoryId: [this.data.product?.categoryId || null, Validators.required]
    });
  }

  onSubmit(): void {
    if (this.productForm.valid && !this.isSubmitting()) {
      this.isSubmitting.set(true);

      if (this.data.isEdit && this.data.product) {
        const updateDto: UpdateProductDto = this.productForm.value;
        this.productService.updateProduct(this.data.product.id, updateDto).subscribe({
          next: () => {
            this.notificationService.showSuccess('Product updated successfully');
            this.dialogRef.close(true);
          },
          error: () => {
            this.isSubmitting.set(false);
          }
        });
      } else {
        const createDto: CreateProductDto = this.productForm.value;
        this.productService.createProduct(createDto).subscribe({
          next: () => {
            this.notificationService.showSuccess('Product created successfully');
            this.dialogRef.close(true);
          },
          error: () => {
            this.isSubmitting.set(false);
          }
        });
      }
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
