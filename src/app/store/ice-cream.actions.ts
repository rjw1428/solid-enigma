
import { createAction, props } from '@ngrx/store';
import { ToppingAmount } from './ice-cream.state';

export const selectFlavor = createAction(
  '[Ice Cream] Select Flavor',
  props<{ flavor: string }>()
);

export const toppingSelected = createAction(
  '[Ice Cream] Topping Selected',
  props<{ topping: string }>()
);

export const addTopping = createAction(
  '[Ice Cream] Add Topping',
  props<{ topping: string }>()
);

export const removeTopping = createAction(
  '[Ice Cream] Remove Topping',
  props<{ topping: string }>()
);

export const toppingAmountSelected = createAction(
    '[Ice Cream] Topping Amount Selected',
    props<{ topping: string, amount: ToppingAmount }>()
);