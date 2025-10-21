import { Actions, createEffect, ofType } from "@ngrx/effects";
import { map, withLatestFrom } from "rxjs";
import { addTopping, removeTopping, toppingSelected } from "./ice-cream.actions";
import { inject, Injectable } from "@angular/core";
import { selectToppingsList } from "./ice-cream.selectors";
import { IceCreamState } from "./ice-cream.state";
import { Store } from "@ngrx/store";

@Injectable()
export class IceCreamEffects {
  private actions$ = inject(Actions);
  private store = inject(Store<{ iceCream: IceCreamState }>);

  toppingEffect$ = createEffect(() =>
    this.actions$.pipe(
      ofType(toppingSelected),
      withLatestFrom(this.store.select(selectToppingsList)),
      map(([{ topping }, toppingsList]) => {
        console.log(`Topping selected: ${topping}`);
        if (toppingsList.includes(topping)) {
          return removeTopping({ topping });
        } else {
          return addTopping({ topping });
        }
      })
    )
  );
}
