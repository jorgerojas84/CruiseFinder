<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useSavedCruisesStore } from "../stores/savedCruises";
const route = useRoute();
const savedStore = useSavedCruisesStore();

const cruise = ref(null);

onMounted(async () => {
  const response = await fetch(
    `${import.meta.env.VITE_API_BASE_URL}/cruises/${route.params.id}`,
  );

  if (response.ok) {
    cruise.value = await response.json();
  }
});
const showConfirmation = ref(false);
function saveCruise() {
  savedStore.saveCruise(cruise.value);
  showConfirmation.value = true;
}
</script>

<template>
  <main class="min-h-screen search-background text-white">
    <div class="mx-auto max-w-7xl px-6 py-10 text-center">
      <div v-if="cruise" class="rounded-xl bg-black/60 p-6">
        <h1 class="text-4xl font-bold text-cyan-400">Cruise Details</h1>
        <img
          :src="cruise.image"
          :alt="cruise.name"
          class="mx-auto mt-6 w-full max-w-lg rounded-xl"
        />
        <h2 class="mt-4 text-2xl font-bold">{{ cruise.name }}</h2>
        <p class="mt-2 capitlaize">Destination: {{ cruise.destination }}</p>
        <p>Duration: {{ cruise.duration }} Nights</p>
        <p>Departure Port: {{ cruise.departureName }}</p>
        <button
          @click="saveCruise"
          class="mt-4 rounded-lg bg-purple-600 px-6 py-3 text-white hover:bg-purple-500 cursor-pointer"
        >
          Save Cruise
        </button>
        <a
          :href="cruise.website"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-4 ml-3 inline-block rounded-lg bg-cyan-400 px-6 py-3 text-black hover:bg-cyan-300"
        >
          Official Website
        </a>
        <p v-if="showConfirmation" class="mt-4 text-green-400 font-bold">
          Cruise successfully saved!
        </p>
      </div>
      <p
        v-else
        class="mt-6 text-4xl font-bold text-red-400 drop-shadow-[0_0_10px_red]"
      >
        Cruise is not found. Please go ahead and return to the search.
      </p>
      <RouterLink
        to="/search"
        class="mt-4 block w-fit mx-auto rounded-lg bg-gray-600 px-6 py-3 text-white hover:bg-purple-500"
      >
        Back to Search
      </RouterLink>
    </div>
  </main>
</template>
