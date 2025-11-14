<template>
  <div>You are seeing the Homepage of the Shell Service
    <div>
      <router-link to="/apps/test">Test link</router-link>
    </div>
    <router-link to="/apps/remote1">Home Remote App (nested router-view)</router-link>

    <div>
      <router-link to="/apps/remote1/nested-page">
        Go to Remote App nested page (nested router-view)
      </router-link>
    </div>
    <router-link to="/ap/remote1">Home Remote App (direct route)</router-link>

    <div>
      <router-link to="/ap/remote1/nested-page">
        Go to Remote App nested page (direct route)
      </router-link>
    </div>

  </div>
</template>

<script setup lang="ts">


</script>
