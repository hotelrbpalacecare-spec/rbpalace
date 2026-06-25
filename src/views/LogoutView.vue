<script setup>
import { onMounted } from 'vue';
import LogoutComponent from '@/components/LogoutComponent.vue';

onMounted(() => {
  // Automatically trigger logout when the view is mounted
  const logoutComponent = ref(null);
  
  nextTick(() => {
    logoutComponent.value?.handleLogout();
  });
});
</script>

<template>
  <div class="logout-view">
    <LogoutComponent ref="logoutComponent" />
    <div class="text-center">
      <p>Logging you out...</p>
    </div>
  </div>
</template>