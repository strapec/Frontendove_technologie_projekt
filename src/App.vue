<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTheme } from 'vuetify'

const drawer = ref(true)
const theme = useTheme()

const isDark = computed(() => theme.global.current.value.dark)

function toggleTheme() {
  theme.global.name.value = isDark.value ? 'aquaLight' : 'aquaDark'
}

const navItems = [
  { title: 'Dashboard', icon: 'mdi-view-dashboard', to: '/' },
  { title: 'Obyvatelia', icon: 'mdi-fish', to: '/obyvatelia' },
  { title: 'Katalóg druhov', icon: 'mdi-book-open-variant', to: '/druhy' },
  { title: 'Meranie vody', icon: 'mdi-water-percent', to: '/merania' },
  { title: 'Údržba', icon: 'mdi-calendar-check', to: '/udrzba' },
]
</script>

<template>
  <v-app>
    <v-navigation-drawer v-model="drawer">
      <v-list nav>
        <v-list-item
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          :prepend-icon="item.icon"
          :title="item.title"
          rounded="lg"
        />
      </v-list>
    </v-navigation-drawer>

    <v-app-bar color="primary" flat>
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-app-bar-title>
        <v-icon icon="mdi-fish" class="mr-2" />
        AquaLog
      </v-app-bar-title>
      <v-spacer />
      <v-btn
        :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'"
        aria-label="Prepnúť tému"
        @click="toggleTheme"
      />
    </v-app-bar>

    <v-main>
      <v-container fluid class="pa-6">
        <RouterView />
      </v-container>
    </v-main>
  </v-app>
</template>