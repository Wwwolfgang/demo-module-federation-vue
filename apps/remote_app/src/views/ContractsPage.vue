<template>
  <div class="contracts-page">
    <h1>Contracts Page</h1>
    <div class="params">
      <p>Tenant ID: {{ tenantId }}</p>
      <p>Organization ID: {{ organizationId }}</p>
      <p>Department ID: {{ departmentId }}</p>
    </div>


  </div>
</template>

<script setup lang="ts">

// Props passed from route
const props = defineProps<{
  tenantId: string
  organizationId: string
  departmentId: string
}>();

// Alternative: get from ro

// Access parameters
const { tenantId, organizationId, departmentId } = props;
// Or: const { tenantId, organizationId, departmentId } = route.params;


</script>