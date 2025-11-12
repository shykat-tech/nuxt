<template>
  <HomePage />
</template>

<script setup>
const route = useRoute();
const pageUrl = route.fullPath.split("?")[0];
const apiFetchConfig = useBackendAPI();

const { data, error, pending } = await useAsyncData(route.fullPath, () =>
  $fetch(
    `/api/v2/pages/find/?format=json&redirect=false&html_path=${pageUrl}`,
    apiFetchConfig
  )
);

const pageData = data.value;

const pageType = pageData?.meta.type.split(".")[1];
</script>
