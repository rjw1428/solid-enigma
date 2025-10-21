export function parse(files) {
    const store = {
        actions: [],
        reducers: [],
        effects: [],
        selectors: []
    };

    for (const file of files) {
        if (file.path.endsWith('.actions.ts')) {
            const actions = file.content.match(/export const (\w+) = createAction\(\s*\[.*\]/g);
            if (actions) {
                for (const action of actions) {
                    const name = action.match(/export const (\w+)/)[1];
                    store.actions.push({ name, file: file.path, summary: `Action: ${name}` });
                }
            }
        } else if (file.path.endsWith('.reducer.ts')) {
            const reducer = file.content.match(/export const (\w+) = createReducer/);
            if (reducer) {
                const name = reducer[1];
                const ons = file.content.match(/on\(([^,]+),/g);
                const onActions = ons ? ons.map(on => on.match(/on\(([^,]+),/)[1]) : [];
                store.reducers.push({ name, file: file.path, onActions, summary: `Reducer: ${name}` });
            }
        } else if (file.path.endsWith('.effects.ts')) {
            const effects = file.content.match(/\w+\$ = createEffect\(\(\) =>/g);
            if (effects) {
                for (const effect of effects) {
                    const name = effect.match(/(\w+)\$ = createEffect/)[1];
                    const ofType = file.content.match(/ofType\(([^)]+)\)/);
                    const ofTypeAction = ofType ? ofType[1] : '';
                    store.effects.push({ name, file: file.path, ofTypeAction, summary: `Effect: ${name}` });
                }
            }
        } else if (file.path.endsWith('.selectors.ts')) {
            const selectors = file.content.match(/export const (\w+) = createSelector/g);
            if (selectors) {
                for (const selector of selectors) {
                    const name = selector.match(/export const (\w+)/)[1];
                    store.selectors.push({ name, file: file.path, summary: `Selector: ${name}` });
                }
            }
        }
    }

    return store;
}