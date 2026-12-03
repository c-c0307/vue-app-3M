
    <script setup lang="ts">

import User from './components/User.vue'
import {ref,onMounted} from 'vue'

const users = ref<{id:number,name:string,email:string}[]>([])

onMounted(async ()=> {

  const res2 = await fetch('https://jsonplaceholder.typicode.com/users?_limit=5');
  const data2 = await res2.json();  
  users.value = data2;
})
</script>

<template>
<div>
    <h1>ゆざページ
    </h1>
</div>
      <div v-for="user in users" :key="user.id">
  <User :name="user.name" :email="user.email" />
      </div>
</template>


