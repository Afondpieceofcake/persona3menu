const originalItems = document.querySelectorAll(".main-menu .menu-item");
const overlays = document.querySelectorAll(".main-menu_overlay");

/*
function animate(holder) {
  holder.classList.remove("select-anim");
  void holder.offsetWidth;
  holder.classList.add("select-anim");
}
*/
function itemSelect() {
  let selector = 0; /* Remember to change this to 0 once prototype is done */
  let previousSelector = 0;

  originalItems[selector].classList.add("selected", "original");

  overlays.forEach(function (layer) {
    const overlayItems = layer.querySelectorAll(".menu-item");
    const holder = layer.querySelector(".item-holder");

    overlayItems[selector].classList.add("selected");
    holder.classList.add(`position-${selector + 1}`);
  });

  document.addEventListener("keydown", function (event) {
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        previousSelector = selector;
        selector = Math.max(selector - 1, 0);
        break;

      case "ArrowRight":
        event.preventDefault();
        previousSelector = selector;
        selector = Math.min(originalItems.length - 1, selector + 1);
        break;

      default:
        return;
    }

    originalItems[previousSelector].classList.remove("selected", "original");
    originalItems[selector].classList.add("selected", "original");

    overlays.forEach(function (layer) {
      const overlayItems = layer.querySelectorAll(".menu-item");
      const holder = layer.querySelector(".item-holder");

      overlayItems[previousSelector].classList.remove("selected");
      overlayItems[selector].classList.add("selected");

      holder.classList.remove(`position-${previousSelector + 1}`);
      holder.classList.add(`position-${selector + 1}`);
      /*animate(holder);*/
    });
  });
}

itemSelect();
