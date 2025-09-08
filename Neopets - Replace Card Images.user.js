// ==UserScript==
// @name         Neopets - Replace Card Images
// @namespace    http://tampermonkey.net/
// @version      2025-09-08
// @description  Replace the playing cards on Neopets PHP games with custom ones.
// @author       Lendri Mujina
// @match        *://www.neopets.com/games/*
// @icon         https://pets.neopets.com/cp/trvdz7jc/1/1.png
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const imageMap = {
    "10_spades" : "https://i.imgur.com/GBWE2Zt.png",
    "11_spades" : "https://i.imgur.com/n39sZR6.png",
    "12_spades" : "https://i.imgur.com/DPo8BOY.png",
    "13_spades" : "https://i.imgur.com/xkqheY1.png",
    "14_spades" : "https://i.imgur.com/FvHZdOY.png",
    "2_spades" : "https://i.imgur.com/EkiYk9u.png",
    "3_spades" : "https://i.imgur.com/n6BKZ2W.png",
    "4_spades" : "https://i.imgur.com/S7Zbj5c.png",
    "5_spades" : "https://i.imgur.com/C4T3iTb.png",
    "6_spades" : "https://i.imgur.com/Aw47gpb.png",
    "7_spades" : "https://i.imgur.com/FNMorx8.png",
    "8_spades" : "https://i.imgur.com/6cOD8Il.png",
    "9_spades" : "https://i.imgur.com/6pn370H.png",
    "10_hearts" : "https://i.imgur.com/pSowg7c.png",
    "11_hearts" : "https://i.imgur.com/bYyzdo6.png",
    "12_hearts" : "https://i.imgur.com/0CPLXW4.png",
    "13_hearts" : "https://i.imgur.com/g9a4O6b.png",
    "14_hearts" : "https://i.imgur.com/pmKjuOM.png",
    "2_hearts" : "https://i.imgur.com/F038BGi.png",
    "3_hearts" : "https://i.imgur.com/UXXFwRN.png",
    "4_hearts" : "https://i.imgur.com/q4XMwDK.png",
    "5_hearts" : "https://i.imgur.com/nJNKbw9.png",
    "6_hearts" : "https://i.imgur.com/W0oeZpi.png",
    "7_hearts" : "https://i.imgur.com/2iLYbUj.png",
    "8_hearts" : "https://i.imgur.com/geM3mfa.png",
    "9_hearts" : "https://i.imgur.com/eslkpsw.png",
    "10_clubs" : "https://i.imgur.com/HRo2g4G.png",
    "11_clubs" : "https://i.imgur.com/dGpXyZx.png",
    "12_clubs" : "https://i.imgur.com/aY0J6pq.png",
    "13_clubs" : "https://i.imgur.com/Jb8rVaA.png",
    "14_clubs" : "https://i.imgur.com/f5zdfud.png",
    "2_clubs" : "https://i.imgur.com/w9ddqiW.png",
    "3_clubs" : "https://i.imgur.com/PzRS0zj.png",
    "4_clubs" : "https://i.imgur.com/bgZMMkq.png",
    "5_clubs" : "https://i.imgur.com/GNqFCrC.png",
    "6_clubs" : "https://i.imgur.com/9oPOcGu.png",
    "7_clubs" : "https://i.imgur.com/mdciv3O.png",
    "8_clubs" : "https://i.imgur.com/soXqKaJ.png",
    "9_clubs" : "https://i.imgur.com/wcJG2bK.png",
    "10_diamonds" : "https://i.imgur.com/pfpWvxI.png",
    "11_diamonds" : "https://i.imgur.com/RftKX5a.png",
    "12_diamonds" : "https://i.imgur.com/xcHrjO2.png",
    "13_diamonds" : "https://i.imgur.com/p7gSHHB.png",
    "14_diamonds" : "https://i.imgur.com/uyLaDBd.png",
    "2_diamonds" : "https://i.imgur.com/su5Eb7e.png",
    "3_diamonds" : "https://i.imgur.com/ooycGFs.png",
    "4_diamonds" : "https://i.imgur.com/bmXCEBm.png",
    "5_diamonds" : "https://i.imgur.com/kScBgAy.png",
    "6_diamonds" : "https://i.imgur.com/6VyMALr.png",
    "7_diamonds" : "https://i.imgur.com/gOSRNdH.png",
    "8_diamonds" : "https://i.imgur.com/FcABmoW.png",
    "9_diamonds" : "https://i.imgur.com/4VNaAML.png"
};

    function replaceImages() {
        const images = document.querySelectorAll('img');
        for (const img of images) {
            const src = img.src;
            for (const key in imageMap) {
                if (src.includes(key)) {
                    if (src.includes("chosen")) { //What happens if a card is highlighted in games like Sakhmet Solitaire
                        img.style.filter = "contrast(2) brightness(1.5) sepia(0.7)"; // Can be replaced with whatever filter is more visible if needed.
                    }
                    else {
                        img.style.filter = "";//Removes the highlight when un-selecting a card
                    }
                    img.src = imageMap[key];
                    break; // Stop checking after the first match
                }
            }
        }
    }

    // Run once initially
    replaceImages();
  
    // Watches if any new cards appear without a page refresh (such as cards being highlighted)
    const observer = new MutationObserver(() => {
        replaceImages();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
  

})();
