<script setup>
import { useSavedCruisesStore } from "../stores/savedCruises";
const savedStore = useSavedCruisesStore();
</script>

<template>
  <main class="min-h-screen bg-slate-950 text-white">
    <div class="mx-auto max-w-7xl px-6 py-10">
      <h1 class="text-4xl font-bold text-cyan-400">Saved Cruises</h1>

      <p class="mt-4 text-lg text-gray-300">
        Total Saved Cruises: {{ savedStore.totalSaved }}
      </p>
      <p
        v-if="savedStore.totalSaved === 0"
        class="mt-6 text-center text-gray-400"
      >
        You have no saved cruises yet. Lets keep looking for your next dream
        vacation!
      </p>
      <div
        v-for="cruise in savedStore.savedCruises"
        :key="cruise.id"
        class="mt-6 rounded-xl bg-black/60 p-6 text-white text-center"
      >
        <img
          :src="cruise.image"
          :alt="cruise.name"
          class="mx-auto w-full max-w-lg rounded-xl"
        />
        <h2 class="mt-4 text-2xl font-bold text-cyan-400">{{ cruise.name }}</h2>
        <p class="mt-2">Destination: {{ cruise.destination }}</p>
        <p>Duration: {{ cruise.duration }} Nights</p>
        <p>Departure Port: {{ cruise.departureName }}</p>
        <RouterLink
          :to="'/details/' + cruise.id"
          class="mt-4 block w-fit mx-auto rounded-lg bg-purple-600 px-6 py-3 text-white hover:bg-purple-500 cursor-pointer"
        >
          View Details
        </RouterLink>
        <button
          @click="savedStore.removeCruise(cruise.id)"
          class="mt-4 rounded-lg bg-red-600 px-6 py-3 text-white hover:bg-red-500 cursor-pointer"
        >
          Remove Cruise
        </button>
      </div>
      <RouterLink
        to="/search"
        class="mt-8 block w-fit mx-auto rounded-lg bg-gray-600 px-6 py-3 text-white hover:bg-purple-500 cursor-pointer"
      >
        Back to Search
      </RouterLink>
    </div>
  </main>
</template>
