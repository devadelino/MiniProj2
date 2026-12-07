<template>
  <div class="management-page-title">
    <h1>{{ title }}</h1>
    <p>{{ subtitle }}</p>
  </div>
</template>

<script>
export default {
  name: 'ManagementPageTitle',
  props: {
    title: { type: String, required: true },
    subtitle: { type: String, required: true }
  }
};
</script>
