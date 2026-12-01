<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const aquariumId = computed(() => String(route.params.id))
</script>

<template>
  <div>
    <v-btn variant="text" prepend-icon="mdi-arrow-left" :to="{ name: 'dashboard' }" class="mb-4">
      Späť na dashboard
    </v-btn>
    <h1 class="text-h4 mb-2">Detail akvária #{{ aquariumId }}</h1>
    <p class="text-medium-emphasis">
      Tu sa zobrazia parametre, obyvatelia a história meraní vybraného akvária.
    </p>
  </div>
</template>