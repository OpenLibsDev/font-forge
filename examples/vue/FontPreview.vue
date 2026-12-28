<script setup>
import { ref, watchEffect } from "vue";
import FontForge from "@openlibsdev/font-forge";

const props = defineProps({
  family: { type: String, default: "Lobster" },
  bold: { type: Boolean, default: false },
  text: { type: String, default: "The quick brown fox" },
});
const name = ref(null);

// load the font, then use the name it is registered under
watchEffect(onCleanup => {
  let live = true;
  onCleanup(() => { live = false; });
  FontForge.defineGoogleFamily(props.family, [400, 700]);
  FontForge.useFamily(props.family, { bold: props.bold }).then(n => { if (live) name.value = n; });
});
</script>

<template>
  <p v-if="!name">Loading {{ family }}…</p>
  <p v-else :style="{ fontFamily: `&quot;${name}&quot;`, fontSize: '48px', margin: 0 }">{{ text }}</p>
</template>
