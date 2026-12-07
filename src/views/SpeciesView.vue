<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useDisplay } from 'vuetify'
import { useSpeciesStore } from '@/stores/species'
import FilterBar from '@/components/FilterBar.vue'
import SpeciesCard from '@/components/SpeciesCard.vue'

const route = useRoute()
const { mdAndUp } = useDisplay()
const speciesStore = useSpeciesStore()

const query = ref('')
const category = ref(null)

const filteredSpecies = computed(() => speciesStore.filterSpecies(query.value, category.value))

// Na mobile sa detail zobrazuje navrchu, tak po kliknutí na kartu odrolujeme hore
watch(
  () => route.params.slug,
  (slug) => {
    if (slug && !mdAndUp.value) window.scrollTo({ top: 0, behavior: 'smooth' })
  },
)
</script>

<template>
  <div>
    <h1 class="text-h4 mb-2">Katalóg druhov</h1>
    <p class="text-medium-emphasis mb-6">
      Databáza druhov s nárokmi na teplotu, pH a veľkosť akvária.
    </p>

    <v-row>
      <v-col cols="12" md="4" class="order-md-last">
        <div class="detail-panel">
          <!-- Vnorená cesta: sem sa vykreslí SpeciesDetailView -->
          <RouterView v-if="route.params.slug" :key="route.params.slug" />
          <v-card v-else variant="tonal" class="pa-6 text-center d-none d-md-block">
            <v-icon icon="mdi-gesture-tap" size="48" class="mb-2" />
            <p>Vyber druh z katalógu a zobrazia sa jeho nároky.</p>
          </v-card>
        </div>
      </v-col>

      <v-col cols="12" md="8">
        <FilterBar v-model:query="query" v-model:category="category" />

        <p class="text-medium-emphasis mb-3">
          Zobrazených {{ filteredSpecies.length }} z {{ speciesStore.speciesCount }} druhov
        </p>

        <v-row v-if="filteredSpecies.length > 0">
          <v-col v-for="item in filteredSpecies" :key="item.id" cols="12" sm="6" xl="4">
            <SpeciesCard :species="item" :selected="item.slug === route.params.slug" />
          </v-col>
        </v-row>
        <p v-else class="text-medium-emphasis">Nenašli sa žiadne druhy.</p>
      </v-col>
    </v-row>
  </div>
</template>

<style scoped>
@media (min-width: 960px) {
  .detail-panel {
    position: sticky;
    top: 80px;
  }
}
</style>
