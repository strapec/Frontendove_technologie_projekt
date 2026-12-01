<script setup lang="ts">
</script>

<template>
  <div>
    <h1 class="text-h4 mb-2">Vitaj v AquaLogu</h1>
    <p class="text-medium-emphasis mb-6">
      Spravuj svoje akváriá, obyvateľov, parametre vody a údržbu na jednom mieste.
    </p>

    <v-card class="pa-4" max-width="500">
      <v-card-title>Dashboard</v-card-title>
      <v-card-text>prehľad tvojich akvárií.</v-card-text>
      <v-card-actions>
        <v-btn color="primary" :to="{ name: 'aquarium-detail', params: { id: 1 } }">
          Ukážkové akvárium
        </v-btn>
      </v-card-actions>
    </v-card>
  </div>
</template>