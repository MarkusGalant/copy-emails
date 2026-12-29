<script setup>
import { X } from "@lucide/vue";
import { ref, shallowRef, useTemplateRef } from "vue";

const props = defineProps({ emails: Array });
const list = shallowRef(props.emails);
const newEmail = ref("");
const input = useTemplateRef("input");

const save = (emails) => chrome.storage.local.set({ emails });
chrome.storage.onChanged.addListener(({ emails }) => (list.value = emails.newValue));

function add() {
  save([...new Set([...list.value, newEmail.value.toLowerCase()])]);
  newEmail.value = "";
}

function remove(email) {
  save(list.value.filter((other) => other !== email));
  input.value.focus();
}
</script>

<template>
  <ul>
    <li v-for="email in list" :key="email">
      <span class="email" :title="email">{{ email }}</span>
      <button
        class="remove"
        :title="t('remove', email)"
        :aria-label="t('remove', email)"
        @click="remove(email)"
      >
        <X />
      </button>
    </li>
  </ul>

  <form @submit.prevent="add">
    <input
      ref="input"
      v-model="newEmail"
      type="email"
      required
      autocomplete="off"
      spellcheck="false"
      :placeholder="t('addLabel')"
      :aria-label="t('addLabel')"
    />
    <button class="add">{{ t("add") }}</button>
  </form>
</template>
