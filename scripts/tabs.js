const Tabs = (function () {
    "use strict";

    const CLASSES_NAMES = {
        ACTIVE: `js-active`,
        SHOW: `js-show`,
        HIDE: `js-hide`,
        BUTTON: `c-tab__button`,
        PANE: `c-tab__pane`,
    };

    function init(params) {
        const tabObject = new TabComponent(params);

        return tabObject;
    }

    class TabComponent {
        constructor(params) {
            const { parentID, headerID, bodyID } = params;

            this.parentID = parentID;
            this.headerID = headerID;
            this.bodyID = bodyID;

            document.getElementById(this.headerID).addEventListener(`click`, (event) => this.#toggleHandler(event));
        }

        #getAllButtonsInto() {
            const currentParentElement = document.getElementById(this.parentID);

            const buttons = currentParentElement.querySelectorAll(`.${CLASSES_NAMES.BUTTON}`);

            return buttons;
        }

        #getAllPanes() {
            const currentParentElement = document.getElementById(this.parentID);

            const panes = currentParentElement.querySelectorAll(`.${CLASSES_NAMES.PANE}`);

            return panes;
        }

        #removeAllItemsActivation(elements) {
            elements.forEach(el => el.classList.remove(CLASSES_NAMES.ACTIVE));
        }

        #addItemActivation(element) {
            element.classList.add(CLASSES_NAMES.ACTIVE);
        }

        #removeAllPanesShow(elements) {
            elements.forEach(el => el.classList.remove(CLASSES_NAMES.SHOW));
        }

        #addPaneShow(element) {
            const target = element.getAttribute(`data-target`);

            const pane = document.getElementById(target?.slice(1));

            pane?.classList.add(CLASSES_NAMES.SHOW);
        }

        #toggleHandler(event) {
            event.stopPropagation();

            const target = event.target;

            if (target.tagName !== `BUTTON`) {
                return;
            }

            this.#removeAllItemsActivation(this.#getAllButtonsInto());
            this.#addItemActivation(target);

            this.#removeAllPanesShow(this.#getAllPanes());
            this.#addPaneShow(target);
        }
    }

    return {
        init,
    };
})();

export default Tabs;
