// ==UserScript==
// @name           Neopets - Negg Value Calculator
// @version        2026-11-24
// @namespace      https://staybrowser.com/
// @match          *://www.neopets.com/browseshop.phtml?owner=*
// @description    Displays how many Neopoints per Negg Token redeemable Neggs cost in user shops.
// @copyright      Lendri Mujina
// @icon           https://pets.neopets.com/cp/j58z8q5z/1/1.png
// @downloadURL https://raw.githubusercontent.com/LendriMujina/Lendri-s-Userscripts/refs/heads/main/Neopets%20-%20Negg%20Value%20Calculator.user.js
// @grant          none
// ==/UserScript==

(function() {
'use strict';

var shopItems = document.querySelectorAll(".bsp-item");

var neggValues = { //Table of all redeemable Neggs with their token values.
	"Battle Duck Negg":8,
	"Blue Cybunny Negg":10,
	"Blue Flower Easter Negg":2,
	"Blue Negg":5,
	"Candy Cane Negg":6,
	"Capn Threelegs Halloween Negg":5,
	"Checkered Easter Negg":8,
	"Chocolate Orange Easter Negg":22,
	"Christmas Pattern Negg":8,
	"Chyrsaberry Surprise Easter Negg":12,
	"Circuit Negg":10,
	"Cog Halloween Negg":5,
	"Combomelon Easter Negg":12,
	"Cookie Negg":2,
	"Cornupepper Easter Negg":12,
	"Dancing Daisy Easter Negg":12,
	"Decorative Negg":6,
	"Faerie Easter Negg":8,
	"Faeries Ruin Negg":20,
	"Festival Negg":4,
	"Fish Negg":50,
	"Fishy Easter Negg":8,
	"Floral Easter Negg":8,
	"Frozen Negg":14,
	"Fruity Faerie Easter Negg":12,
	"Glass Negg":5,
	"Green Festival Negg":4,
	"Green Negg":3,
	"Icy Negg":2,
	"Island Mystic Halloween Negg":5,
	"Lemon and Lime Easter Negg":32,
	"Lemon Sherbert Easter Negg":12,
	"Lemon Swirly Negg":4,
	"Lever of Doom Halloween Negg":5,
	"Lime Swirly Negg":3,
	"Lovely Lime Easter Negg":12,
	"Luxury Chocolate Easter Negg":28,
	"Maple Syrup Negg":6,
	"Mint Chocolate Easter Negg":26,
	"Mutated Negg":10,
	"Negg":1,
	"Negg Cream Cookie":11,
	"Negg of Marble":25,
	"Orange Negg":4,
	"Ornate Purple Negg":5,
	"Partitioned Negg":6,
	"Pastel Swirl Easter Negg":8,
	"Peach Flower Easter Negg":2,
	"Peachpa Easter Negg":12,
	"Phear Easter Negg":12,
	"Pink Negg":5,
	"Pink Swirly Easter Negg":8,
	"Pretty Pink Easter Negg":18,
	"Princess Amira Halloween Negg":5,
	"Punegg":9,
	"Purple Cybunny Negg":10,
	"Purple Negg":2,
	"Rainbow Cybunny Negg":10,
	"Rainbow Negg":6,
	"Rainbow Vanilla Negg":9,
	"Ranegg":9,
	"Rock Negg":7,
	"Rose Swirl Easter Negg":2,
	"Sardplant Easter Negg":12,
	"Scented Easter Negg":8,
	"Scrambled Rainbow Negg":12,
	"Speckled Negg":10,
	"Spotted Easter Negg":24,
	"Spring Flowers Easter Negg":8,
	"Strawberries and Cream Easter Negg":16,
	"Strawberry Swirl Easter Negg":12,
	"Super Icy Negg":4,
	"Sweet and Sour Negg":6,
	"Swirly Negg #498":5,
	"Ultimate Icy Negg":8,
	"Ultra Icy Negg":6,
	"Yellow Negg":6,
	"Yellow Patterned Easter Negg":2,
	"Yenegg":9
};

for (let i = 0; i < shopItems.length; i++) {
	var itemButton = shopItems[i].querySelector("button");
	var itemName = itemButton.getAttribute("data-name");
	if (Object.hasOwn(neggValues,itemName)){
		var neggEvaluation = document.createElement('span');
		var npCost = itemButton.getAttribute("data-price");
		var itemTokens = neggValues[itemName];
		var npPerNt = Math.ceil(npCost / itemTokens);
		neggEvaluation.innerHTML = "🍆"+itemTokens+" | 🪙" + npPerNt.toLocaleString('en-US') + "<span style='font-size:0.8em;'>/<sub>NT</sub></span>";
		itemButton.appendChild(neggEvaluation);
        console.log(neggEvaluation);
	}
}


})();
