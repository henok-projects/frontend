<template>
  <v-app>
    <router-view />
    <v-snackbar v-model="snackbar" color="success">
      Client migrated successfully
    </v-snackbar>
  </v-app>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const snackbar = ref(false);  // Track snackbar visibility

// You can trigger this on successful migration
const showMigrationSnackbar = () => {
  snackbar.value = true;
  setTimeout(() => {
    snackbar.value = false;  // Hide after a few seconds
  }, 3000);
};
</script>
