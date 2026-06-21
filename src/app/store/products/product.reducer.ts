import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { createReducer, on } from '@ngrx/store';
import { Product } from '../../core/models/product.model';
import * as ProductActions from './product.actions';

export interface ProductState extends EntityState<Product> {
  selectedProductId: number | null;
  loading: boolean;
  error: string | null;
  successMessage: string | null;
}

export const adapter: EntityAdapter<Product> = createEntityAdapter<Product>();

const initialState: ProductState = adapter.getInitialState({
  selectedProductId: null,
  loading: false,
  error: null,
  successMessage: null,
});

export const productReducer = createReducer(
  initialState,

  on(ProductActions.loadProducts, ProductActions.loadProduct, state => ({
    ...state, loading: true, error: null,
  })),
  on(ProductActions.loadProductsSuccess, (state, { products }) =>
    adapter.setAll(products, { ...state, loading: false })
  ),
  on(ProductActions.loadProductSuccess, (state, { product }) =>
    adapter.upsertOne(product, { ...state, loading: false })
  ),
  on(ProductActions.loadProductsFailure, ProductActions.loadProductFailure, (state, { error }) => ({
    ...state, loading: false, error,
  })),

  on(ProductActions.addProduct, ProductActions.updateProduct, ProductActions.deleteProduct, state => ({
    ...state, loading: true, error: null, successMessage: null,
  })),
  on(ProductActions.addProductSuccess, (state, { product }) =>
    adapter.addOne(product, { ...state, loading: false, successMessage: 'Product added successfully!' })
  ),
  on(ProductActions.updateProductSuccess, (state, { product }) =>
    adapter.updateOne({ id: product.id, changes: product }, { ...state, loading: false, successMessage: 'Product updated successfully!' })
  ),
  on(ProductActions.deleteProductSuccess, (state, { id }) =>
    adapter.removeOne(id, { ...state, loading: false, successMessage: 'Product deleted successfully!' })
  ),
  on(ProductActions.addProductFailure, ProductActions.updateProductFailure, ProductActions.deleteProductFailure, (state, { error }) => ({
    ...state, loading: false, error,
  })),

  on(ProductActions.selectProduct, (state, { id }) => ({ ...state, selectedProductId: id })),
  on(ProductActions.clearProductError, state => ({ ...state, error: null, successMessage: null }))
);

export const { selectAll, selectEntities, selectIds, selectTotal } = adapter.getSelectors();
