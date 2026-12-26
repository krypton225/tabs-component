# Tabs Component

A small tabs component written in plain HTML, CSS and JavaScript. It has no dependencies and no build step, and you can use several independent instances on one page.

## Run the demo

The scripts are ES modules, which browsers don't load from `file://`, so serve the folder over HTTP:

```bash
git clone https://github.com/krypton225/tabs-component.git
cd tabs-component
npx serve
```

Then open the URL printed in the terminal. Any other static server, such as the VS Code Live Server extension, works too.

## Usage

### 1. Add the files

Copy `scripts/tabs.js` and `styles/index.css` into your project, then link the stylesheet and your own script:

```html
<link rel="stylesheet" href="./styles/index.css" />
<script src="./scripts/script.js" type="module"></script>
```

`index.css` also contains the demo's page styles (a global reset and the `body` font and colors). Remove those rules if they conflict with yours.

### 2. Write the markup

```html
<div class="c-tab" id="my-tabs">
    <ul class="c-tab__header" id="my-tabs-header" role="tablist">
        <li class="c-tab__item" role="presentation">
            <button class="c-tab__button js-active" id="home-tab" data-type="tab"
                data-target="#home-pane" type="button" role="tab">Home</button>
        </li>

        <li class="c-tab__item" role="presentation">
            <button class="c-tab__button" id="profile-tab" data-type="tab"
                data-target="#profile-pane" type="button" role="tab">Profile</button>
        </li>
    </ul>

    <div class="c-tab__body" id="my-tabs-body">
        <div class="c-tab__pane js-show" id="home-pane" role="tabpanel" data-type="pane">
            Home content
        </div>

        <div class="c-tab__pane" id="profile-pane" role="tabpanel" data-type="pane">
            Profile content
        </div>
    </div>
</div>
```

- Each button's `data-target` must be `#` followed by the `id` of its pane.
- Every `id` must be unique on the page.
- To choose the tab that is open at first, put `js-active` on its button and `js-show` on its pane.
- To disable a tab, add the `disabled` attribute to its button.

### 3. Initialize it

In `scripts/script.js`:

```js
import Tabs from "./tabs.js";

Tabs.init({
    parentID: "my-tabs",
    headerID: "my-tabs-header",
    bodyID: "my-tabs-body",
});
```

### Multiple instances

Call `Tabs.init()` once for each tabs block, using that block's own IDs:

```js
Tabs.init({
    parentID: "first-tab",
    headerID: "first-tab-header",
    bodyID: "first-tab-body",
});

Tabs.init({
    parentID: "second-tab",
    headerID: "second-tab-header",
    bodyID: "second-tab-body",
});
```

## API

### `Tabs.init(options)`

Attaches the click handling to one tabs block and returns its `TabComponent` instance.

| Option     | Type     | Description                                                          |
| ---------- | -------- | -------------------------------------------------------------------- |
| `parentID` | `string` | `id` of the `.c-tab` wrapper                                         |
| `headerID` | `string` | `id` of the `.c-tab__header` list; it must exist when `init` is called |
| `bodyID`   | `string` | `id` of the `.c-tab__body` element; stored, but not currently used   |

Pass the IDs without a leading `#`.

## Classes

| Class            | Purpose                              |
| ---------------- | ------------------------------------ |
| `c-tab`          | Wrapper for one tabs block           |
| `c-tab__header`  | List of tab buttons                  |
| `c-tab__item`    | List item around a button            |
| `c-tab__button`  | Tab button                           |
| `c-tab__body`    | Wrapper for the panes                |
| `c-tab__pane`    | Content pane, hidden by default      |
| `js-active`      | Marks the active button              |
| `js-show`        | Marks the visible pane               |

## Limitations

- Use only text inside tab buttons. Clicks on a nested element, such as an icon, are ignored.
- Don't nest one tabs block inside another. Switching the outer tabs also resets the inner ones.
- Arrow-key navigation and `aria-selected` / `aria-controls` are not implemented.

## Project structure

```text
├── index.html          Demo page with three tabs blocks
├── scripts/
│   ├── script.js       Initializes the demo tabs
│   └── tabs.js         The component
└── styles/
    └── index.css       Component and demo styles
```
