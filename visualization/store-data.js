  export const files = [
    {
      "path": "/Volumes/Samsung SSD 990 EVO/rjw/GitProjects/ngrx-vis/src/app/store/ice-cream.selectors.ts",
      "content": "import { createFeatureSelector, createSelector } from '@ngrx/store';\nimport { IceCreamState } from './ice-cream.state';\n\nexport const selectIceCreamState = createFeatureSelector<IceCreamState>('iceCream');\n\nexport const selectFlavor = createSelector(\n  selectIceCreamState,\n  (state) => state.flavor\n);\n\nexport const selectToppings = createSelector(\n  selectIceCreamState,\n  (state) => state.toppings\n);\n\nexport const selectToppingsList = createSelector(\n  selectToppings,\n  (toppings) => Object.keys(toppings)\n);\n\nexport const showToppingsMenu = createSelector(\n  selectIceCreamState,\n  (state) => state.flavor !== ''\n);"
    },
    {
      "path": "/Volumes/Samsung SSD 990 EVO/rjw/GitProjects/ngrx-vis/src/app/store/ice-cream.effects.ts",
      "content": "import { Actions, createEffect, ofType } from \"@ngrx/effects\";\nimport { map, withLatestFrom } from \"rxjs\";\nimport { addTopping, removeTopping, toppingSelected } from \"./ice-cream.actions\";\nimport { inject, Injectable } from \"@angular/core\";\nimport { selectToppingsList } from \"./ice-cream.selectors\";\nimport { IceCreamState } from \"./ice-cream.state\";\nimport { Store } from \"@ngrx/store\";\n\n@Injectable()\nexport class IceCreamEffects {\n  private actions$ = inject(Actions);\n  private store = inject(Store<{ iceCream: IceCreamState }>);\n\n  toppingEffect$ = createEffect(() =>\n    this.actions$.pipe(\n      ofType(toppingSelected),\n      withLatestFrom(this.store.select(selectToppingsList)),\n      map(([{ topping }, toppingsList]) => {\n        console.log(`Topping selected: ${topping}`);\n        if (toppingsList.includes(topping)) {\n          return removeTopping({ topping });\n        } else {\n          return addTopping({ topping });\n        }\n      })\n    )\n  );\n}"
    },
    {
      "path": "/Volumes/Samsung SSD 990 EVO/rjw/GitProjects/ngrx-vis/src/app/store/ice-cream.reducer.ts",
      "content": "import { createReducer, on } from '@ngrx/store';\nimport { IceCreamState, ToppingAmount } from './ice-cream.state';\nimport { addTopping, removeTopping, selectFlavor, toppingAmountSelected } from './ice-cream.actions';\n\nexport const initialState: IceCreamState = {\n  flavor: '',\n  toppings: {},\n};\nexport const iceCreamReducer = createReducer(\n  initialState,\n  on(selectFlavor, (state, { flavor }) => ({ ...state, flavor })),\n  on(addTopping, (state, { topping }) => {\n    const toppings = { ...state.toppings, [topping]: 'normal' as ToppingAmount };\n    return { ...state, toppings };\n  }),\n  on(removeTopping, (state, { topping }) => {\n    const { [topping]: removed, ...toppings } = state.toppings;\n    return { ...state, toppings };\n  }),\n  on(toppingAmountSelected, (state, { topping, amount }) => {\n    const toppings = { ...state.toppings, [topping]: amount };\n    return { ...state, toppings };\n  })\n);"
    },
    {
      "path": "/Volumes/Samsung SSD 990 EVO/rjw/GitProjects/ngrx-vis/src/app/store/ice-cream.actions.ts",
      "content": "import { createAction, props } from '@ngrx/store';\nimport { ToppingAmount } from './ice-cream.state';\n\nexport const selectFlavor = createAction(\n  '[Ice Cream] Select Flavor',\n  props<{ flavor: string }>()\n);\n\nexport const toppingSelected = createAction(\n  '[Ice Cream] Topping Selected',\n  props<{ topping: string }>()\n);\n\nexport const addTopping = createAction(\n  '[Ice Cream] Add Topping',\n  props<{ topping: string }>()\n);\n\nexport const removeTopping = createAction(\n  '[Ice Cream] Remove Topping',\n  props<{ topping: string }>()\n);\n\nexport const toppingAmountSelected = createAction(\n    '[Ice Cream] Topping Amount Selected',\n    props<{ topping: string, amount: ToppingAmount }>()\n);"
    },
    {
      "path": "/Volumes/Samsung SSD 990 EVO/rjw/GitProjects/ngrx-vis/src/app/store/ice-cream.state.ts",
      "content": "export type ToppingAmount = 'light' | 'normal' | 'heavy';\n\nexport interface IceCreamState {\n  flavor: string;\n  toppings: { [topping: string]: ToppingAmount };\n}\n"
    }
  ]
  