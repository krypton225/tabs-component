const Tabs = (function () {
    "use strict";

    const CLASSES_NAMES = {
        ACTIVE: `js-active`,
        SHOW: `js-show`,
        HIDE: `js-hide`,
        BUTTON: `c-tab__button`,
        PANE: `c-tab__pane`,
    };

    let parentElement;
    let parentTabsHeaderElement;
    let parentTabsBodyElement;
    let allButtons;
    let allPanes;

    function init(elementsIDs) {
        const { parentID, headerID, bodyID } = elementsIDs;

        parentElement = document.getElementById(parentID);
        parentTabsHeaderElement = document.getElementById(headerID);
        parentTabsBodyElement = document.getElementById(bodyID);
        allButtons = getAllButtonsInto(parentTabsHeaderElement);
        allPanes = getAllPanes(parentTabsBodyElement);

        parentTabsHeaderElement.addEventListener(`click`, (event) => toggleHandler(event));
    }

    function getAllButtonsInto(parent) {
        const buttons = parent.querySelectorAll(`.${CLASSES_NAMES.BUTTON}`);

        return buttons;
    }

    function getAllPanes(parent) {
        const panes = parent.querySelectorAll(`.${CLASSES_NAMES.PANE}`);

        return panes;
    }

    function removeAllItemsActivation(elements) {
        elements.forEach(el => el.classList.remove(CLASSES_NAMES.ACTIVE));
    }

    function addItemActivation(element) {
        element.classList.add(CLASSES_NAMES.ACTIVE);
    }

    function removeAllPanesShow(elements) {
        elements.forEach(el => el.classList.remove(CLASSES_NAMES.SHOW));
    }

    function addPaneShow(element) {
        const target = element.getAttribute(`data-target`);

        const pane = document.getElementById(target?.slice(1));

        pane?.classList.add(CLASSES_NAMES.SHOW);
    }

    function toggleHandler(event) {
        event.stopPropagation();

        const target = event.target;

        if (target.tagName !== `BUTTON`) {
            return;
        }

        removeAllItemsActivation(allButtons);
        addItemActivation(target);

        removeAllPanesShow(allPanes);
        addPaneShow(target);
    }

    return {
        init,
    };
})();

export default Tabs;
