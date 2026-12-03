<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

type Photo = { id: number; title: string; url: string }

const route = useRoute()
const post = ref<Photo | null>(null)

watch(
  () => route.params.id,
  async (id) => {
    if (typeof id !== 'string') {
      throw new Error('Post ID route parameter is missing')
    }

    const response = await fetch(`https://jsonplaceholder.typicode.com/photos/${id}`)
    if (!response.ok) {
      throw new Error(`Failed to load post ${id}: ${response.status}`)
    }

    post.value = await response.json() as Photo
  },
  { immediate: true },
)
</script>

<template>
  <div v-if="post">
    <h1>{{ post.title }}</h1>
    <img :src="post.url" :alt="post.title">
  </div>
</template>

