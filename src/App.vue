<script setup>
import { useRoute } from 'vue-router';
const route = useRoute();
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <router-view class="flex-grow" />
  </div>
</template>

<style scoped>
/* Add any additional styles if needed */
</style>




