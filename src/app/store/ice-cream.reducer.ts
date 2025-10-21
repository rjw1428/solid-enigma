
import { createReducer, on } from '@ngrx/store';
import { IceCreamState, ToppingAmount } from './ice-cream.state';
import { addTopping, removeTopping, selectFlavor, toppingAmountSelected } from './ice-cream.actions';

export const initialState: IceCreamState = {
  flavor: '',
  toppings: {},
};

export const iceCreamReducer = createReducer(
  initialState,
  on(selectFlavor, (state, { flavor }) => ({ ...state, flavor })),
  on(addTopping, (state, { topping }) => {
    const toppings = { ...state.toppings, [topping]: 'normal' as ToppingAmount };
    return { ...state, toppings };
  }),
  on(removeTopping, (state, { topping }) => {
    const { [topping]: removed, ...toppings } = state.toppings;
    return { ...state, toppings };
  }),
  on(toppingAmountSelected, (state, { topping, amount }) => {
    const toppings = { ...state.toppings, [topping]: amount };
    return { ...state, toppings };
  })
);
