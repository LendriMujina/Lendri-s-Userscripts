// ==UserScript==
// @name         Neopets - TVW P2W Popup Blocker
// @namespace    https://staybrowser.com/
// @version      2025-09-16
// @description  Removes the popup on the Void Within hub page telling you to buy chapter boosters.
// @author       Lendri Mujina
// @match        https://www.neopets.com/tvw/
// @grant        none
// @icon         https://images.neopets.com/items/1iim534da3.gif
// ==/UserScript==
(function () {
    'use strict';
  let popup = document.querySelector("#TVWChapterBoostPopup");
  let shade = document.querySelector("#navpopupshade__2020");
  popup.remove();
  shade.remove()
})();
