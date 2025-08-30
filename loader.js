const ver = "V3.1.2";
let isDev = false;

// Caminho base: troca SEU_USUARIO/SEU_REPO pelo seu GitHub
const repoPath = `https://raw.githubusercontent.com/SEU_USUARIO/SEU_REPO/refs/heads/${isDev ? "dev" : "main"}`;

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.body.appendChild(s);
  });
}

function loadCss(src) {
  return new Promise((resolve, reject) => {
    const l = document.createElement('link');
    l.rel = "stylesheet";
    l.href = src;
    l.onload = resolve;
    l.onerror = reject;
    document.head.appendChild(l);
  });
}

(async () => {
  // Dependências externas
  await loadScript("https://cdn.jsdelivr.net/npm/darkreader@4.9.92/darkreader.min.js");
  await loadCss("https://cdn.jsdelivr.net/npm/toastify-js/src/toastify.min.css");
  await loadScript("https://cdn.jsdelivr.net/npm/toastify-js");

  // Seus módulos
  await loadScript(`${repoPath}/mainMenu.js`);
  await loadScript(`${repoPath}/statusPanel.js`);
  await loadScript(`${repoPath}/devTab.js`);
  await loadScript(`${repoPath}/widgetBot.js`);
  await loadScript(`${repoPath}/autoAnswer.js`);
  await loadScript(`${repoPath}/customBanner.js`);
  await loadScript(`${repoPath}/minuteFarm.js`);
  await loadScript(`${repoPath}/questionSpoof.js`);
  await loadScript(`${repoPath}/rgbLogo.js`);
  await loadScript(`${repoPath}/videoSpoof.js`);

  console.log("✅ Khanware carregado!");
  if (typeof sendToast === "function") sendToast("🌿 Khanware injetado com sucesso!");
})();
