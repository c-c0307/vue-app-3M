<script setup lang="ts">
import Post from './components/Post.vue'

import {ref,onMounted} from 'vue'

const posts = ref<{id:number,title:string,url:string}[]>([])

onMounted(async ()=> {
  const res = await fetch('https://jsonplaceholder.typicode.com/photos?_limit=5');
  const data = await res.json();
  posts.value = data;


})
</script>

<template>
   <div v-for="post in posts" :key="post.id">
  <Post :title="post.title" :image="post.url" :id="post.id" />
  <RouterLink :to="'/post/'+post.id">Go to Post</RouterLink>
   </div>

</template>

