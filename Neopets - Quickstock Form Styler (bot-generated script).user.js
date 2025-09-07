// ==UserScript==
// @name         Neopets - Quickstock Form Styler
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Style and scroll the quickstock form
// @author       ChatGPT 4o
// @match        *://www.neopets.com/quickstock*
// @grant        none
// @icon         https://pets.neopets.com/cp/trvdz7jc/1/1.png
// ==/UserScript==

(function() {
    'use strict';

    function styleQuickstockForm() {
        const form = document.querySelector('form[name="quickstock"]');
        if (form) {
            form.style.maxHeight = '700px';
            form.style.overflow = 'scroll';

            // Optional: scroll to the bottom
            form.scrollTop = form.scrollHeight;
        }
    }

    // Run once the DOM is fully loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', styleQuickstockForm);
    } else {
        styleQuickstockForm();
    }
})();
