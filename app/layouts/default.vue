<template>
  <div>
    <nav class="bg-yellow-300 shadow shadow-gray-400 mb-5">
      <div
        class="flex flex-wrap items-center justify-center md:justify-between h-15 md:flex-nowrap"
      >
        <h1 class="text-xl font-bold">Simpsons API</h1>
        <div class="text-gray-600 w-full md:w-auto">
          <ul class="flex font-semibold justify-between">
            <li class="px-4 py-2 text-indigo-600">
              <a href="#">Home</a>
            </li>
            <li class="px-4 py-2 hover:text-indigo-500">
              <a href="#">Characters</a>
            </li>
            <li class="px-4 py-2 hover:text-indigo-500">
              <a href="#">Episodes</a>
            </li>
            <li class="px-4 py-2 hover:text-indigo-500">
              <a href="#">About</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <slot />
  </div>
</template>
