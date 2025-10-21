import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { IceCreamState, ToppingAmount } from './store/ice-cream.state';
import { selectFlavor, toppingAmountSelected, toppingSelected } from './store/ice-cream.actions';
import * as fromIceCream from './store/ice-cream.selectors';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class AppComponent {

  flavors = ['Vanilla', 'Chocolate', 'Strawberry'];
  allToppings = ['Fudge', 'Sprinkles', 'Whip Cream', 'Cherry'];
  toppingAmountOptions: ToppingAmount[] = ['light', 'normal', 'heavy'];
  flavor$ = this.store.select(fromIceCream.selectFlavor);
  toppings$ = this.store.select(fromIceCream.selectToppingsList);
  toppingsAmounts$ = this.store.select(fromIceCream.selectToppings);
  showToppingsMenu$ = this.store.select(fromIceCream.showToppingsMenu);

  constructor(private store: Store<{ iceCream: IceCreamState }>) {  }

  selectFlavor(flavor: string) {
    this.store.dispatch(selectFlavor({ flavor }));
  }

  toggleTopping(topping: string) {
    this.store.dispatch(toppingSelected({ topping }));
  }

  selectToppingAmount(topping: string, amount: ToppingAmount) {
    this.store.dispatch(toppingAmountSelected({ topping, amount }));
  }

  asIsOrder(a: any, b: any) {
    return 1;
  }
}
