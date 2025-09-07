// ==UserScript==
// @name         Neopets - Cynical Premium Icon
// @namespace    http://tampermonkey.net/
// @version      2025-09-04
// @description  Turns the Neopets Premium perk icon upside-down to remind you that you've sold your soul.
// @author       LendriMujina
// @match        https://www.neopets.com/*
// @icon         https://images.neopets.com/items/1iim534da3.gif
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    let evilSign = document.querySelectorAll(".premium-icon");
    for(let i = 0;i < evilSign.length;i++){
        evilSign[i].style.rotate = "175deg";
        evilSign[i].style.filter = "hue-rotate(190deg) invert(1)";
    }
})();
