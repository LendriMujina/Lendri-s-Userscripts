// ==UserScript==
// @name         Neopets - Daily Interest Display
// @namespace    https://staybrowser.com/
// @version      2025-04-03
// @description  Show daily bank interest below annual interest
// @author       Lendri Mujina
// @match        *://www.neopets.com/bank.phtml*
// @downloadURL  https://raw.githubusercontent.com/LendriMujina/Lendri-s-Userscripts/refs/heads/main/Neopets%20-%20Daily%20Interest%20Display.user.js
// @icon         https://pets.neopets.com/cp/j58z8q5z/1/1.png
// @grant        none
// ==/UserScript==
(function () {
    'use strict';
    // Your code here...
  
  let interestBox = document.querySelector(".bank-interest-yearly");
  let annIntText = document.querySelector("#txtAnnualInterest");
  let annIntRate = parseFloat(annIntText.textContent.replace(/,/g, '').replace(/[^\d.]/g, ''));
  let dailyIntRate = Math.ceil(annIntRate/365);
  let dailyIntText = dailyIntRate.toLocaleString('en-US');
  interestBox.innerHTML = interestBox.innerHTML + `<br><span class="bank-text-bold">Daily Interest: </span> <span id="txtDailyInterest" class="bank-text">` + dailyIntText + ` NP</span>`;
})();
