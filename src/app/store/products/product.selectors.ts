import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductState, selectAll, selectEntities } from './product.reducer';

export const selectProductState = createFeatureSelector<ProductState>('products');

export const selectAllProducts = createSelector(selectProductState, selectAll);
export const selectProductEntities = createSelector(selectProductState, selectEntities);
export const selectProductsLoading = createSelector(selectProductState, s => s.loading);
export const selectProductsError = createSelector(selectProductState, s => s.error);
export const selectProductsSuccessMessage = createSelector(selectProductState, s => s.successMessage);
export const selectSelectedProductId = createSelector(selectProductState, s => s.selectedProductId);
export const selectSelectedProduct = createSelector(
  selectProductEntities,
  selectSelectedProductId,
  (entities, id) => (id !== null ? entities[id] ?? null : null)
);
export const selectProductById = (id: number) =>
  createSelector(selectProductEntities, entities => entities[id] ?? null);
