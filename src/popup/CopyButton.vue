<script setup>
import { Check, Copy, X } from "@lucide/vue";
import { ref } from "vue";

const props = defineProps({ email: String });

const icons = { ready: Copy, copied: Check, failed: X };
const state = ref("ready");

async function copy() {
  try {
    await navigator.clipboard.writeText(props.email);
    state.value = "copied";
    setTimeout(() => window.close(), 800);
  } catch {
    state.value = "failed";
  }
}
</script>

<template>
  <button class="copy" :data-state="state" :title="email" @click="copy">
    <span class="email">{{ email }}</span>
    <component :is="icons[state]" />
  </button>
  <span class="screen-reader-only" role="status">{{ state === "ready" ? "" : t(state) }}</span>
</template>
