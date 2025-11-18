<script lang="ts" setup>
const getFamilyImage = () => "https://www.pngplay.com/wp-content/uploads/14/The-Simpsons-Family-Picture-PNG-HD-Quality.png"
</script>

<template>
  <div class="flex flex-col items-center p-10 gap-5">
    <h1
      class="text-4xl font-bold leading-snug tracking-tight text-gray-800 lg:text-4xl lg:leading-tight xl:text-6xl xl:leading-tight">
      Welcome to D'ohNuxt
    </h1>
    <div class="flex flex-col items-center">
      <p class="py-5 text-xl font-bold text-center leading-normal text-gray-700 lg:text-xl xl:text-2xl">
        This is a Simpsons-themed page for all fans, where you can find all the information about your
        favorite characters from the Simpsons universe and much more.
      </p>
      <img :src="getFamilyImage()" alt="The Simpsons Family" class="rounded-lg mb-5" width="500" height="300">
    </div>
  </div>
</template>
