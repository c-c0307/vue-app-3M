<script setup lang="ts">
defineProps(['name',"email"])


</script>

<style scoped>
    div{
        border:1px solid #ccc;
        padding:10px;
        margin:10px;
    }
    img{
        width:100px;
        height:100px;
    }
    
</style>

<template>
    <div>

        <img :src="email":alt="name"/>
        <div>{{name}}</div>
    </div>
</template>