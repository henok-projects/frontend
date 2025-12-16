<template>
  <v-list>
    <v-list-item v-for="client in clients" :key="client.id">
      {{ client.name }}
    </v-list-item>
  </v-list>
</template>

<script>
import clientService from '@/services/clientService';

export default {
  data() {
    return {
      clients: []
    };
  },
  mounted() {
    this.load();
  },
  methods: {
    load() {
      clientService.getNewClients().then(res => {
        this.clients = res.data;
      });
    }
  }
};
</script>
