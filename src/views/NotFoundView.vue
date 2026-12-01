<script setup lang="ts">
</script>

<template>
  <div class="text-center mt-12">
    <v-icon icon="mdi-fish-off" size="96" color="primary" class="mb-4" />
    <h1 class="text-h3 mb-2">404</h1>
    <p class="text-medium-emphasis mb-6">Táto stránka sa utopila. Skús sa vrátiť na dashboard.</p>
    <v-btn color="primary" :to="{ name: 'dashboard' }">Na dashboard</v-btn>
  </div>
</template>