
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { IceCreamState } from './ice-cream.state';

export const selectIceCreamState = createFeatureSelector<IceCreamState>('iceCream');

export const selectFlavor = createSelector(
  selectIceCreamState,
  (state) => state.flavor
);

export const selectToppings = createSelector(
  selectIceCreamState,
  (state) => state.toppings
);

export const selectToppingsList = createSelector(
  selectToppings,
  (toppings) => Object.keys(toppings)
);

export const showToppingsMenu = createSelector(
  selectIceCreamState,
  (state) => state.flavor !== ''
);