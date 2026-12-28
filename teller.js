// Telt bezoek en het tikken op Download en Spelen met GoatCounter: zonder cookies, en niet wie je bent.
// Eigen bezoek niet meetellen? Open op dat toestel een keer https://thirdpiglet.nl/#toggle-goatcounter
(() => {
  if (!/(^|\.)thirdpiglet\.nl$/.test(location.hostname)) return;   // niet bij proberen op de computer

  const script = document.createElement("script");
  script.async = true;
  script.dataset.goatcounter = "https://thirdpiglet.goatcounter.com/count";
  script.src = "https://gc.zgo.at/count.v5.js";                       // vaste versie: het bestand kan niet ongemerkt veranderen
  script.integrity = "sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ";
  script.crossOrigin = "anonymous";
  document.head.append(script);

  // De naam komt uit de link, zodat een nieuwe versie van een app gewoon doortelt.
  const naamVan = (link) => {
    const apk = /\/([A-Za-z]+)-[\d.]+\.apk$/.exec(link.pathname);
    if (apk) return "download-" + apk[1];
    return link.hostname === "letsthrowdice.com" ? "spelen-LetsThrowDice" : null;
  };
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    const naam = link && naamVan(link);
    if (naam) window.goatcounter?.count?.({ path: naam, title: naam, event: true });
  });
})();
