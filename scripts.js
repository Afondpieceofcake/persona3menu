const mainMenu = document.querySelector(".main-menu");
const menuItem = document.querySelectorAll(".menu-item");
let menuOverlay = document.querySelector(".main-menu_overlay-1 .item-holder");

function itemSelect(element) {
  let selector = 0; /* Remember to change this to 0 once prototype is done */
  let overlay = selector + 3;
  let previousSelector = 0;
  let previousOverlay = previousSelector + 3;

  menuItem[selector].classList.add("selected", "original");
  menuItem[overlay].classList.add("selected");

  document.addEventListener("keydown", function (event) {
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        previousSelector = selector;
        previousOverlay = overlay;
        selector = Math.max(0, selector - 1);
        overlay = Math.max(3, overlay - 1);
        menuOverlay.classList.add(`position-${selector + 1}`);
        menuOverlay.classList.remove(
          `position-${previousSelector + 1}`,
        ); /* Causes the overlay to lag behind by one button press, fix later. I'm not sure why this doesn't work */
        console.log("selector = " + selector);
        console.log("overlay = " + overlay);

        break;

      case "ArrowRight":
        event.preventDefault();
        previousSelector = selector;
        previousOverlay = overlay;
        selector = Math.min(menuItem.length / 2 - 1, selector + 1);
        overlay = Math.min(menuItem.length / 2 + 2, selector + 3);
        menuOverlay.classList.add(
          `position-${Math.min(menuItem.length / 2, selector + 1)}`,
        );
        menuOverlay.classList.remove(
          `position-${Math.min(menuItem.length / 2 + 1, selector + 3)}`,
        );
        console.log(selector);
        console.log(overlay);
        break;
    }

    menuItem[previousSelector].classList.remove("selected", "original");
    menuItem[previousOverlay].classList.remove("selected");
    menuItem[selector].classList.add("selected", "original");
    menuItem[overlay].classList.add("selected");
  });
}

itemSelect();
