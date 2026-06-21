import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable, switchMap } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Product } from '../../../core/models/product.model';
import { loadProduct, deleteProduct, selectProduct } from '../../../store/products/product.actions';
import { selectProductsLoading, selectProductsSuccessMessage } from '../../../store/products/product.selectors';
import { selectProductEntities } from '../../../store/products/product.selectors';
import { map } from 'rxjs/operators';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDividerModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    MatSnackBarModule,
  ],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss'],
})
export class ProductDetailComponent implements OnInit {
  product$!: Observable<Product | null | undefined>;
  loading$!: Observable<boolean>;
  productId!: number;

  constructor(
    private store: Store,
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.store.dispatch(loadProduct({ id: this.productId }));
    this.store.dispatch(selectProduct({ id: this.productId }));

    this.product$ = this.store.select(selectProductEntities).pipe(
      map(entities => entities[this.productId])
    );
    this.loading$ = this.store.select(selectProductsLoading);

    this.store.select(selectProductsSuccessMessage).subscribe(msg => {
      if (msg) this.snackBar.open(msg, 'Close', { duration: 3000 });
    });
  }

  editProduct(): void {
    this.router.navigate(['/products', this.productId, 'edit']);
  }

  confirmDelete(product: Product): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { name: product.name },
      width: '380px',
    });
    ref.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.store.dispatch(deleteProduct({ id: product.id }));
        this.router.navigate(['/products']);
      }
    });
  }

  getStockClass(stock: number): string {
    if (stock === 0) return 'out-of-stock';
    if (stock < 10) return 'low-stock';
    return 'in-stock';
  }
}
