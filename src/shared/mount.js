import { createApp } from "vue";
import "./style.css";

export async function mount(page) {
  const { email: profileEmail } = await chrome.identity.getProfileUserInfo({
    accountStatus: "ANY",
  });
  const { emails } = await chrome.storage.local.get({ emails: profileEmail ? [profileEmail] : [] });

  document.documentElement.lang = chrome.i18n.getMessage("language");
  const app = createApp(page, { emails });
  app.config.globalProperties.t = chrome.i18n.getMessage;
  app.mount("#app");
}
