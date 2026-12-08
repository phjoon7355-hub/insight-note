const installButton = document.getElementById('install-app');
let installPrompt;

function hideInstallButton() {
  installPrompt = undefined;
  installButton.hidden = true;
}

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener('click', async () => {
  if (!installPrompt) return;
  const prompt = installPrompt;
  hideInstallButton();
  try {
    await prompt.prompt();
  } catch (error) {
    console.warn('앱 설치 화면을 열지 못했습니다.', error);
  }
});

window.addEventListener('appinstalled', hideInstallButton);
