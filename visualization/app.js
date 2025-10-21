import { NodeEditor, Input, Output, Node } from 'rete';
import { AreaPlugin } from 'rete-area-plugin';
import { ConnectionPlugin } from 'rete-connection-plugin';
import { RenderPlugin } from 'rete-render-plugin';
import { files } from './store-data.js';
import { parse } from './parser.js';

async function main() {
    const container = document.querySelector('#rete');
    const editor = new NodeEditor();
    const area = new AreaPlugin(container);
    const render = new RenderPlugin();
    const connection = new ConnectionPlugin();

    editor.use(area);
    area.use(render);
    area.use(connection);

    class CustomNode extends Node {
        constructor(name, summary, type) {
            super(name);
            this.summary = summary;
            this.type = type;
            this.addInput('in', new Input('in'));
            this.addOutput('out', new Output('out'));
        }

        data = {};

        nodeData(data) {
            this.data = data;
            this.update();
        }

        render() {
            const { name, summary, type } = this;
            return `
                <div class="node ${type.toLowerCase()}">
                    <div class="title">${name}</div>
                    <div class="summary">${summary}</div>
                </div>
            `;
        }
    }

    const store = parse(files);
    const nodes = new Map();

    async function createNode(item, type) {
        const node = new CustomNode(item.name, item.summary, type);
        await editor.addNode(node);
        nodes.set(item.name, node);
    }

    for (const action of store.actions) {
        await createNode(action, 'Action');
    }

    for (const reducer of store.reducers) {
        await createNode(reducer, 'Reducer');
        for (const actionName of reducer.onActions) {
            if (nodes.has(actionName)) {
                await editor.connect(nodes.get(actionName).outputs.out, nodes.get(reducer.name).inputs.in);
            }
        }
    }

    for (const effect of store.effects) {
        await createNode(effect, 'Effect');
        if (nodes.has(effect.ofTypeAction)) {
            await editor.connect(nodes.get(effect.ofTypeAction).outputs.out, nodes.get(effect.name).inputs.in);
        }
    }

    for (const selector of store.selectors) {
        await createNode(selector, 'Selector');
    }

    area.translate(100, 100);

    setTimeout(() => {
        editor.view.resize();
        area.zoomAt(editor.getNodes());
    }, 10);
}

main();
