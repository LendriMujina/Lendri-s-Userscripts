// ==UserScript==
// @name         Neopets - Expressive Cheat!ers
// @namespace    https://staybrowser.com/
// @version      2025-04-29
// @description  Makes Cheat! opponents change images based on how the game's going
// @author       Lendri Mujina
// @match        *://www.neopets.com/games/cheat/cheat.phtml
// @icon         https://pets.neopets.com/cp/j58z8q5z/1/1.png
// @grant        none
// ==/UserScript==
(function () {
    'use strict';
    // Your code here...
    let opponents = document.querySelectorAll('table[width="540"] > tbody > tr > td');

function rnd(limit) {return Math.ceil(Math.random() * limit);}
function randomWords(list){ 
		var selection = rnd(list.length-1);
		return list[selection];
	}

function replaceImage(enemy){
  console.log(enemy.outerHTML);
    const img = enemy.querySelector('img');
    const url = img.src;
    const filename = url.substring(url.lastIndexOf('/') + 1);
    const charID = parseInt(filename[0]);
    var expression = "normal";
    const handSize = parseInt(enemy.querySelector('b').textContent);
    if (handSize <= 5) {
        expression = "think";
    }
    else if (handSize >= 20) {
        expression = "angry";
    }
    else {
        let expList = ["normal","normal"];
        if (charID >= 8) {    //Only Agent 00 Hog and Spectre have animations
            expList.push("anim");
        }
        expression = randomWords(expList);
    }
   var newURL = "https://images.neopets.com/games/cheat/" + charID.toString() + "_" + expression + ".gif";

    return newURL;
}
  
function randomFlip(){
   const coin = Math.floor(Math.random() * 2) + 1;
   if (coin == 2) {
       return "-1";
    }
   else {
       return "1";
    }
}

for (let i = 0; i < opponents.length; i++) {
  let targetImage = opponents[i].querySelector('img');
  targetImage.src = replaceImage(opponents[i]);
  targetImage.style.transform = "scaleX(" + randomFlip() + ")";
}

})();
