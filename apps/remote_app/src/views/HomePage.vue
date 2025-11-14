<template>
  <div>
    You are seeing the Home Page of the Remote App
    <router-link :to="{ name: 'nestedPage' }">Nested Page</router-link>
    <div>
      <router-link
        :to="{ name: 'contracts', params: { 'organizationId': 1, 'tenantId': 2, 'departmentId': 3 } }">Contracts
        Page</router-link>
    </div>
    <div>
      <router-link to="/1/2/3/contracts">Contracts
        Page</router-link>
    </div>
  </div>
</template>
<script setup lang="ts"></script>