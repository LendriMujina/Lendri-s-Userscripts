// ==UserScript==
// @name         Neopets - Replace Card Images
// @namespace    http://tampermonkey.net/
// @version      2025-09-07
// @description  Replace the playing cards on Neopets PHP games with custom ones.
// @author       ChatGPT 4o & Lendri Mujina
// @match        *://www.neopets.com/games/*
// @icon         https://pets.neopets.com/cp/trvdz7jc/1/1.png
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const imageMap = {
    "10_spades" : "https://i.imgur.com/fjQKWRy.png",
    "11_spades" : "https://i.imgur.com/vbsAUKg.png",
    "12_spades" : "https://i.imgur.com/yYzjrrU.png",
    "13_spades" : "https://i.imgur.com/LsvpgLN.png",
    "14_spades" : "https://i.imgur.com/dDf1JFz.png",
    "2_spades" : "https://i.imgur.com/aVvRzNx.png",
    "3_spades" : "https://i.imgur.com/1AgRn9f.png",
    "4_spades" : "https://i.imgur.com/BStpHwQ.png",
    "5_spades" : "https://i.imgur.com/uTNvzL7.png",
    "6_spades" : "https://i.imgur.com/3VI6Nlb.png",
    "7_spades" : "https://i.imgur.com/n2Hx5Bk.png",
    "8_spades" : "https://i.imgur.com/ywASmvK.png",
    "9_spades" : "https://i.imgur.com/tZzw6QS.png",
    "10_hearts" : "https://i.imgur.com/pztzpCn.png",
    "11_hearts" : "https://i.imgur.com/386pBzO.png",
    "12_hearts" : "https://i.imgur.com/pyaBF8u.png",
    "13_hearts" : "https://i.imgur.com/1aXVcBG.png",
    "14_hearts" : "https://i.imgur.com/xChBptr.png",
    "2_hearts" : "https://i.imgur.com/cMY2EyX.png",
    "3_hearts" : "https://i.imgur.com/OJgB7dp.png",
    "4_hearts" : "https://i.imgur.com/BicY0Xu.png",
    "5_hearts" : "https://i.imgur.com/mwU0dKP.png",
    "6_hearts" : "https://i.imgur.com/3D2QtqN.png",
    "7_hearts" : "https://i.imgur.com/m9HrsEL.png",
    "8_hearts" : "https://i.imgur.com/tYNQMA9.png",
    "9_hearts" : "https://i.imgur.com/zg2lgr8.png",
    "10_clubs" : "https://i.imgur.com/6JGCuJA.png",
    "11_clubs" : "https://i.imgur.com/gGzlEuh.png",
    "12_clubs" : "https://i.imgur.com/nVocT1d.png",
    "13_clubs" : "https://i.imgur.com/6luRPp0.png",
    "14_clubs" : "https://i.imgur.com/YGl6LB9.png",
    "2_clubs" : "https://i.imgur.com/ObnWYh5.png",
    "3_clubs" : "https://i.imgur.com/qvHdTME.png",
    "4_clubs" : "https://i.imgur.com/41KZfMN.png",
    "5_clubs" : "https://i.imgur.com/eULsxc4.png",
    "6_clubs" : "https://i.imgur.com/lI3Oy6v.png",
    "7_clubs" : "https://i.imgur.com/2EO4akg.png",
    "8_clubs" : "https://i.imgur.com/tP1TA87.png",
    "9_clubs" : "https://i.imgur.com/Rr4aSgr.png",
    "10_diamonds" : "https://i.imgur.com/Z6jyQTk.png",
    "11_diamonds" : "https://i.imgur.com/Wx7CpH0.png",
    "12_diamonds" : "https://i.imgur.com/tgvYHB3.png",
    "13_diamonds" : "https://i.imgur.com/YzQPbPM.png",
    "14_diamonds" : "https://i.imgur.com/PnrCKkV.png",
    "2_diamonds" : "https://i.imgur.com/2qmt8lq.png",
    "3_diamonds" : "https://i.imgur.com/H0XHzUm.png",
    "4_diamonds" : "https://i.imgur.com/Y2Go6s7.png",
    "5_diamonds" : "https://i.imgur.com/SU1i4zp.png",
    "6_diamonds" : "https://i.imgur.com/P2Sy6SS.png",
    "7_diamonds" : "https://i.imgur.com/3lSGvZu.png",
    "8_diamonds" : "https://i.imgur.com/6OTdleh.png",
    "9_diamonds" : "https://i.imgur.com/921ex67.png"
};

    function replaceImages() {
        const images = document.querySelectorAll('img');
        for (const img of images) {
            const src = img.src;
            for (const key in imageMap) {
                if (src.includes(key)) {
                    img.src = imageMap[key];
                    break; // Stop checking after the first match
                }
            }
        }
    }

    // Run once initially
    replaceImages();

    // Also run whenever new nodes are added (for dynamic content)
    const observer = new MutationObserver(() => {
        replaceImages();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();
