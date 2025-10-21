export type ToppingAmount = 'light' | 'normal' | 'heavy';

export interface IceCreamState {
  flavor: string;
  toppings: { [topping: string]: ToppingAmount };
}