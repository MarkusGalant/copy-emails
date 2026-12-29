import { readFileSync } from "node:fs";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

const read = (path) => readFileSync(path, "utf8");
const messages = JSON.parse(read("public/_locales/en/messages.json"));

const $ = (selector) => document.querySelector(selector);
const listed = () => [...document.querySelectorAll(".email")].map((node) => node.textContent);
const row = (email) =>
  [...document.querySelectorAll(".copy, li")].find(
    (item) => item.querySelector(".email").textContent === email,
  );

let stored;
let onStorageChanged;

async function open(page, { profile = "me@example.com", emails } = {}) {
  if (emails) stored = { emails };
  chrome.identity.getProfileUserInfo.mockResolvedValue({ email: profile });
  document.body.innerHTML = '<div id="app"></div>';
  vi.resetModules();
  await import(`../src/${page}/main.js`);
}

const openPopup = (data) => open("popup", data);
const openOptions = (data) => open("options", data);

function add(email) {
  $("input").value = email;
  $("input").dispatchEvent(new Event("input"));
  $(".add").click();
}

beforeEach(() => {
  stored = {};
  vi.stubGlobal("chrome", {
    i18n: {
      getMessage: (key, value) => messages[key].message.replace("$EMAIL$", value),
    },
    identity: { getProfileUserInfo: vi.fn() },
    storage: {
      local: {
        get: vi.fn(async (defaults) => ({ ...defaults, ...stored })),
        set: vi.fn(async (values) => {
          Object.assign(stored, values);
          onStorageChanged({ emails: { newValue: values.emails } });
        }),
      },
      onChanged: { addListener: (listener) => (onStorageChanged = listener) },
    },
  });
  vi.stubGlobal("navigator", { clipboard: { writeText: vi.fn().mockResolvedValue() } });
  vi.spyOn(window, "close").mockImplementation(() => {});
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

test("starts with the Chrome profile email", async () => {
  await openPopup();

  expect(listed()).toEqual(["me@example.com"]);
  expect($("p")).toBeNull();
});

test("sets the page language", async () => {
  await openPopup();

  expect(document.documentElement.lang).toBe("en");
});

test("shows the saved list as it is", async () => {
  await openPopup({ emails: ["work@example.com", "me@example.com"] });

  expect(listed()).toEqual(["work@example.com", "me@example.com"]);
});

test("shows a hint when there are no emails", async () => {
  await openPopup({ profile: "" });

  expect(listed()).toEqual([]);
  expect($("p").textContent).toBe(messages.empty.message);
});

test("copies the clicked email, confirms it and closes the popup", async () => {
  await openPopup({ emails: ["work@example.com"] });
  vi.useFakeTimers();
  const button = row("work@example.com");
  button.click();
  await vi.advanceTimersByTimeAsync(0);

  expect(navigator.clipboard.writeText).toHaveBeenCalledExactlyOnceWith("work@example.com");
  expect(button.dataset.state).toBe("copied");
  expect(button.nextElementSibling.textContent).toBe("Copied");
  expect(window.close).not.toHaveBeenCalled();

  await vi.advanceTimersByTimeAsync(1000);
  expect(window.close).toHaveBeenCalledOnce();
});

test("reports a failed copy and stays open", async () => {
  await openPopup();
  vi.useFakeTimers();
  navigator.clipboard.writeText.mockRejectedValue(new Error("denied"));
  const button = row("me@example.com");
  button.click();
  await vi.advanceTimersByTimeAsync(1000);

  expect(button.dataset.state).toBe("failed");
  expect(button.nextElementSibling.textContent).toBe("Couldn't copy");
  expect(window.close).not.toHaveBeenCalled();
});

test("the popup only copies", async () => {
  await openPopup();

  expect($(".remove")).toBeNull();
  expect($("form")).toBeNull();
});

test("adds an email in lower case, saves it and clears the field", async () => {
  await openOptions();
  add("New@Example.com");

  await vi.waitFor(() => expect($("input").value).toBe(""));
  expect(listed()).toEqual(["me@example.com", "new@example.com"]);
  expect(stored.emails).toEqual(["me@example.com", "new@example.com"]);
});

test("does not list an email twice", async () => {
  await openOptions({ emails: ["work@example.com"] });
  add("work@example.com");

  await vi.waitFor(() => expect($("input").value).toBe(""));
  expect(listed()).toEqual(["work@example.com"]);
});

test.each(["", "not-an-email"])("rejects %j", async (value) => {
  await openOptions();
  add(value);

  expect($("input").checkValidity()).toBe(false);
  expect(chrome.storage.local.set).not.toHaveBeenCalled();
});

test("removes an email", async () => {
  await openOptions({ emails: ["work@example.com", "other@example.com"] });
  row("work@example.com").querySelector(".remove").click();

  await vi.waitFor(() => expect(listed()).toEqual(["other@example.com"]));
  expect(stored.emails).toEqual(["other@example.com"]);
  expect(document.activeElement).toBe($("input"));
});

test("shows emails added in another options page", async () => {
  await openOptions();
  onStorageChanged({ emails: { newValue: ["me@example.com", "other@example.com"] } });

  await vi.waitFor(() => expect(listed()).toEqual(["me@example.com", "other@example.com"]));
});

test("does not bring back a removed profile email", async () => {
  await openOptions();
  row("me@example.com").querySelector(".remove").click();
  await vi.waitFor(() => expect(listed()).toEqual([]));

  await openPopup();
  expect(listed()).toEqual([]);
});

test("both languages have the same messages", () => {
  const ukrainian = JSON.parse(read("public/_locales/uk/messages.json"));
  expect(Object.keys(ukrainian).sort()).toEqual(Object.keys(messages).sort());
});
