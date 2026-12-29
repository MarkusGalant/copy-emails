<script setup>
import CopyButton from "./CopyButton.vue";

defineProps({ emails: Array });
</script>

<template>
  <CopyButton v-for="email in emails" :key="email" :email="email" />
  <p v-if="!emails.length">{{ t("empty") }}</p>
</template>
