
// ==UserScript==
// @name         Saab J35Ö Draken - GeoFS 3.9
// @namespace    SaabJ35O
// @version      0.1.0
// @description  Austrian Saab J35Ö Draken for GeoFS
// @match        https://www.geo-fs.com/*
// @match        https://geo-fs.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    const DRAKEN = {
        name: "Saab J35Ö Draken",
        manufacturer: "Saab",
        country: "Austria",
        version: "0.1.0"
    };

    console.log(
        "🇦🇹 " + DRAKEN.name + " Userscript geladen!"
    );

    function initialize() {
        if (!window.geofs) {
            setTimeout(initialize, 1000);
            return;
        }

        console.log("GeoFS erkannt!");
        console.log("Draken-Projekt initialisiert:", DRAKEN);
    }

    initialize();

})();
