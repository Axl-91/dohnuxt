<script lang="ts" setup>
const getFamilyImage = () =>
  "https://www.pngplay.com/wp-content/uploads/14/The-Simpsons-Family-Picture-PNG-HD-Quality.png";
</script>

<template>
  <div class="flex flex-col items-center p-5 gap-5">
    <h1
      class="text-4xl font-bold leading-snug tracking-tight text-gray-800 lg:text-4xl lg:leading-tight xl:text-6xl xl:leading-tight"
    >
      Welcome to D'ohNuxt
    </h1>
    <div class="flex flex-col items-center">
      <p
        class="py-4 px-6 mx-auto mb-4 max-w-5xl text-xl font-bold text-center leading-relaxed text-gray-800 bg-yellow-200 border-2 border-yellow-400 rounded-xl shadow-lg xl:text-2xl"
      >
        This is a Simpsons-themed page for all fans, where you can find all the
        information about your favorite characters from the Simpsons universe
        and much more.
      </p>
      <img
        :src="getFamilyImage()"
        alt="The Simpsons Family"
        class="rounded-lg mb-5"
        width="500"
        height="300"
      />
    </div>
  </div>
</template>
