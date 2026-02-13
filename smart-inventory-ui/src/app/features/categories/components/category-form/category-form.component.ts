import { Component, Inject, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Category, CreateCategoryDto, UpdateCategoryDto } from '../../../../core/models/category.model';
import { NotificationService } from '../../../../core/services/notification.service';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.scss'
})
export class CategoryFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private categoryService = inject(CategoryService);
  private notificationService = inject(NotificationService);
  private dialogRef = inject(MatDialogRef<CategoryFormComponent>);

  categoryForm!: FormGroup;
  isSubmitting = signal(false);

  constructor(@Inject(MAT_DIALOG_DATA) public data: { isEdit: boolean; category?: Category }) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.categoryForm = this.fb.group({
      name: [this.data.category?.name || '', [Validators.required, Validators.minLength(2)]],
      description: [this.data.category?.description || '', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.categoryForm.valid && !this.isSubmitting()) {
      this.isSubmitting.set(true);

      if (this.data.isEdit && this.data.category) {
        const updateDto: UpdateCategoryDto = this.categoryForm.value;
        this.categoryService.updateCategory(this.data.category.id, updateDto).subscribe({
          next: () => {
            this.notificationService.showSuccess('Category updated successfully');
            this.dialogRef.close(true);
          },
          error: () => {
            this.isSubmitting.set(false);
          }
        });
      } else {
        const createDto: CreateCategoryDto = this.categoryForm.value;
        this.categoryService.createCategory(createDto).subscribe({
          next: () => {
            this.notificationService.showSuccess('Category created successfully');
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
