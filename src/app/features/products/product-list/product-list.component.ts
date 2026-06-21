import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Product } from '../../../core/models/product.model';
import { loadProducts, deleteProduct, selectProduct } from '../../../store/products/product.actions';
import { selectAllProducts, selectProductsLoading, selectProductsSuccessMessage } from '../../../store/products/product.selectors';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatSnackBarModule,
    MatDialogModule,
  ],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
})
export class ProductListComponent implements OnInit {
  products$!: Observable<Product[]>;
  loading$!: Observable<boolean>;
  displayedColumns = ['id', 'name', 'category', 'price', 'stock', 'actions'];

  constructor(
    private store: Store,
    private router: Router,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.store.dispatch(loadProducts());
    this.products$ = this.store.select(selectAllProducts);
    this.loading$ = this.store.select(selectProductsLoading);

    this.store.select(selectProductsSuccessMessage).subscribe(msg => {
      if (msg) this.snackBar.open(msg, 'Close', { duration: 3000, panelClass: ['success-snack'] });
    });
  }

  viewProduct(product: Product): void {
    this.store.dispatch(selectProduct({ id: product.id }));
    this.router.navigate(['/products', product.id]);
  }

  editProduct(product: Product): void {
    this.store.dispatch(selectProduct({ id: product.id }));
    this.router.navigate(['/products', product.id, 'edit']);
  }

  confirmDelete(product: Product): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { name: product.name },
      width: '380px',
    });
    ref.afterClosed().subscribe(confirmed => {
      if (confirmed) this.store.dispatch(deleteProduct({ id: product.id }));
    });
  }

  getStockClass(stock: number): string {
    if (stock === 0) return 'out-of-stock';
    if (stock < 10) return 'low-stock';
    return 'in-stock';
  }
}
