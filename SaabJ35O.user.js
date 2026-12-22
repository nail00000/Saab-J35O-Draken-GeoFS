
// ==UserScript==
// @name         Saab J35Ö Draken - GeoFS 3.9
// @namespace    SaabJ35O
// @version      0.2.1
// @description  Austrian Saab J35Ö Draken
// @match        https://3.geo-fs.com/geofs.php*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    console.info("🇦🇹 SAAB J35Ö DRAKEN: SCRIPT GESTARTET!");

    function checkGeoFS() {
        if (typeof window.geofs === "undefined") {
            console.info("Draken: Warte auf GeoFS...");
            return;
        }

        console.info("Draken: GeoFS erfolgreich erkannt!");
        console.info("Draken: Bereit für die Integration.");
    }

    checkGeoFS();

})();
