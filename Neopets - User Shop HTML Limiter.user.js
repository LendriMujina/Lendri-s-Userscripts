// ==UserScript==
// @name         Neopets - User Shop HTML Limiter
// @namespace    http://tampermonkey.net/
// @version      2026-12-08b
// @description  Limit the size of custom shop descriptions by putting them in a scrollbox with a configurable height.
// @author       Lendri Mujina
// @include      *://*.neopets.com/browseshop*
// @match        *://*.neopets.com/browseshop*
// @icon         https://pets.neopets.com/cp/j58z8q5z/1/1.png
// @grant        none
// ==/UserScript==

(function () {
    'use strict';
    
  var shopHTML = document.querySelector(".bsp-description-inline");
  
  shopHTML.style.maxHeight = "250px";
  shopHTML.style.overflowY = "scroll";
  
})();
