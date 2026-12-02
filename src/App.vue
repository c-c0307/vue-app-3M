<script setup lang="ts">
import Post from './components/Post.vue'
import {ref,onMounted} from 'vue'

const posts = ref<{title:string,image:string}[]>([])
const users = ref<{title:string,image:string}[]>([])

onMounted(async ()=> {
  const res = await fetch('https://jsonplaceholder.typicode.com/photos');
  const data = await res.json();
  posts.value = data;

  const res2 = await fetch('https://jsonplaceholder.typicode.com/users');
  const data2 = await res.json();
  posts.value = data2;
})
</script>

<template>
  <div v-for="post in posts":key="post.id">
    <Post :title="post.title" :image="post.url" />
  </div>
</template>
