// ==UserScript==
// @name         Neopets - Codestone Counter (with SDB Autofill)
// @namespace    http://tampermonkey.net/
// @version      2026-07-11b
// @description  Counts needed training items, links to your SDB, and pre-fills return fields there. Now supports the updated SDB.
// @author       Lendri Mujina
// @match        *://www.neopets.com/island/training.phtml?type=status*
// @match        *://www.neopets.com/island/fight_training.phtml?type=status*
// @match        *://www.neopets.com/pirates/academy.phtml?type=status*
// @match        *://www.neopets.com/safetydeposit.phtml*
// @downloadURL  https://github.com/LendriMujina/Lendri-s-Userscripts/raw/refs/heads/main/Neopets%20-%20Codestone%20Counter.user.js
// @grant        none
// @icon         https://pets.neopets.com/cp/trvdz7jc/1/1.png
// ==/UserScript==

(function () {
  'use strict';

  const url = window.location.href;

  // === Autofill: SDB Side ===
  // Credit to xiaoxiong for this module; I never would have figured out how to work with the new layout otherwise.

  if (
	url.includes("process_safetydeposit.phtml") ||
	url.includes("safetydeposit.phtml")
  ) {
    (async () => {
      await waitFor(".sdb-table tbody .sdb-item-checkbox");
	  const sdbTable = document.querySelector("#sdb-vue-app .sdb-table tbody");
	  if (!sdbTable) return;
	  const urlParams = new URLSearchParams(window.location.search);
	  for (const [key, value] of urlParams.entries()) {
		const match = key.match(/^fill\[(\d+)\]$/);
		if (match) {
		  const itemId = match[1];
		  const itemCheckbox = sdbTable.querySelector("#sdb-chk-"+itemId) ?? null;
		  if(!itemCheckbox){
			console.warn(`[SDB Autofill] No input found for item ${itemId}`);
			continue;
		  }
		  const itemRow = itemCheckbox.closest("tr");
		  const itemQtyInput = itemRow.querySelector(".np-stepper-input");
		  itemCheckbox.click();
		  itemQtyInput.value = value;
		itemQtyInput.dispatchEvent(new Event("input", { bubbles: true }));
		  console.log(`[SDB Autofill] Set item ${itemId} to ${value}`);
		}
	  }
	  const selectAction = await waitFor(".sdb-drawer select");
	  selectAction.value = "inventory";
	  selectAction.dispatchEvent(new Event("change", { bubbles: true }));
    })().catch(error => {
      console.error("[SDB Autofill] Error:", error);
    });
	return;


	function waitFor(selector, {root = document, timeout = 30000} = {}) {
	  return new Promise((resolve, reject) => {
		const existing = root.querySelector(selector);
		if (existing) {
		  resolve(existing);
		  return;
		}
		const observer = new MutationObserver(() => {
		  const element = root.querySelector(selector);
		  if (!element) return;
		  observer.disconnect();
		  resolve(element);
		});
		observer.observe(root === document ? document.body : root, {
		  childList: true,
		  subtree: true,
		});
		setTimeout(() => {
		  observer.disconnect();
		  reject(new Error(`Timed out waiting for ${selector}`));
		}, timeout);
	  });
	}
  }

  // === Training Side ===

  const itemsToCount = {
    codestones: [
      { name: "Mau", id: 7458, src: "//images.neopets.com/items/codestone1.gif" },
      { name: "Tai-Kai", id: 7459, src: "//images.neopets.com/items/codestone2.gif" },
      { name: "Lu", id: 7460, src: "//images.neopets.com/items/codestone3.gif" },
      { name: "Vo", id: 7461, src: "//images.neopets.com/items/codestone4.gif" },
      { name: "Eo", id: 7462, src: "//images.neopets.com/items/codestone5.gif" },
      { name: "Main", id: 7463, src: "//images.neopets.com/items/codestone6.gif" },
      { name: "Zei", id: 7464, src: "//images.neopets.com/items/codestone7.gif" },
      { name: "Orn", id: 7465, src: "//images.neopets.com/items/codestone8.gif" },
      { name: "Har", id: 7466, src: "//images.neopets.com/items/codestone9.gif" },
      { name: "Bri", id: 7467, src: "//images.neopets.com/items/codestone10.gif" },
      { name: "Mag", id: 22208, src: "//images.neopets.com/items/codestone11.gif" },
      { name: "Vux", id: 22209, src: "//images.neopets.com/items/codestone12.gif" },
      { name: "Cui", id: 22210, src: "//images.neopets.com/items/codestone13.gif" },
      { name: "Kew", id: 22211, src: "//images.neopets.com/items/codestone14.gif" },
      { name: "Sho", id: 22212, src: "//images.neopets.com/items/codestone15.gif" },
      { name: "Zed", id: 22213, src: "//images.neopets.com/items/codestone16.gif" }
    ],
    dubloons: [
      { name: "💀1", id: 12755, src: "//images.neopets.com/items/dubloon1.gif" },
      { name: "💀2", id: 12756, src: "//images.neopets.com/items/dubloon2.gif" },
      { name: "💀5", id: 12757, src: "//images.neopets.com/items/dubloon3.gif" }
    ]
  };

  function countItems(items, container) {
    return items.map(item => ({
      name: item.name,
      id: item.id,
      count: container.querySelectorAll(`img[src="${item.src}"]`).length
    })).filter(item => item.count > 0);
  }

function renderTable(counts, link, type) {
  const itemsPerRow = window.location.href.includes("island/training.phtml") ? 5 : 3;

  let rows = '';
  for (let i = 0; i < counts.length; i += itemsPerRow) {
    const rowItems = counts.slice(i, i + itemsPerRow);
    rows += '<tr>';
    rowItems.forEach(item => {
      rows += `
        <td style="padding: 10px 10px 10px 10px; text-align: left;font-weight:bold;">${item.name}:</td>
        <td style="padding: 10px 10px 10px 10px; text-align: right;">${item.count}</td>
      `;
    });
    rows += '</tr>';
  }

  return `
    <table style="font-family: monospace; width: 100%; max-width: 600px; margin: auto; border-spacing: 10px;">
      <tbody>${rows}</tbody>
    </table>
    <br><a href="${link}" target="_blank" style="font-weight: bold;">${type}</a>`;
};

function buildTransferLink(counts, searchTerm) {
  const baseUrl = `https://www.neopets.com/safetydeposit.phtml?obj_name=${searchTerm}`;
  const queryString = counts
    .map(item => `fill[${item.id}]=${item.count}`)
    .join("&");

  return `${baseUrl}&${queryString}`;
}

  // === Page Detection + Table Injection ===

  const container = document.querySelector('table[width="500"][align="center"][cellpadding="3"][cellspacing="0"] > tbody');
  if (!container) return;

  let counts = [];
  let linkText = "SDB link";

  let searchTerm = "codestone";

if (url.includes("island/training")) {
  counts = countItems(itemsToCount.codestones.slice(0, 10), container);
  linkText = "Retrieve Codestones from SDB";
  searchTerm = "codestone";
} else if (url.includes("island/fight_training")) {
  counts = countItems(itemsToCount.codestones.slice(10), container);
  linkText = "Retrieve Red Codestones from SDB";
  searchTerm = "codestone";
} else if (url.includes("pirates/academy")) {
  counts = countItems(itemsToCount.dubloons, container);
  linkText = "Retrieve Dubloons from SDB";
  searchTerm = "dubloon+coin";
}

const sdbLink = buildTransferLink(counts, searchTerm);
  const newHeaderText = renderTable(counts, sdbLink, linkText);

  const headerText = document.querySelector("td.content > div > p > b") || document.querySelector("td.content > p > b");
  if (headerText) {
    headerText.innerHTML = newHeaderText;
  } else {
    console.warn("Header text not found; unable to display codestone/dubloon count.");
  }
})();
