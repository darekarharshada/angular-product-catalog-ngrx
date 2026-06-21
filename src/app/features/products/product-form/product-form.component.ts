import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { Product } from '../../../core/models/product.model';
import { addProduct, updateProduct } from '../../../store/products/product.actions';
import { selectProductEntities, selectProductsLoading, selectProductsError } from '../../../store/products/product.selectors';
import { map } from 'rxjs/operators';

const CATEGORIES = ['Electronics', 'Furniture', 'Clothing', 'Food & Beverage', 'Sports', 'Books', 'Toys', 'Other'];

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatDividerModule,
  ],
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss'],
})
export class ProductFormComponent implements OnInit {
  form!: FormGroup;
  isEditMode = false;
  productId!: number;
  loading$!: Observable<boolean>;
  error$!: Observable<string | null>;
  categories = CATEGORIES;

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.isEditMode = !!this.productId;
    this.loading$ = this.store.select(selectProductsLoading);
    this.error$ = this.store.select(selectProductsError);

    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      price: [null, [Validators.required, Validators.min(0.01)]],
      category: ['', Validators.required],
      stock: [null, [Validators.required, Validators.min(0)]],
      imageUrl: ['', Validators.required],
    });

    if (this.isEditMode) {
      this.store.select(selectProductEntities).pipe(
        map(entities => entities[this.productId])
      ).subscribe(product => {
        if (product) {
          this.form.patchValue({
            name: product.name,
            description: product.description,
            price: product.price,
            category: product.category,
            stock: product.stock,
            imageUrl: product.imageUrl,
          });
        }
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const value = this.form.value;

    if (this.isEditMode) {
      const updated: Product = { id: this.productId, createdAt: '', ...value };
      this.store.dispatch(updateProduct({ product: updated }));
    } else {
      this.store.dispatch(addProduct({ product: value }));
    }
  }

  get title(): string {
    return this.isEditMode ? 'Edit Product' : 'Add New Product';
  }

  get submitLabel(): string {
    return this.isEditMode ? 'Update Product' : 'Add Product';
  }
}
