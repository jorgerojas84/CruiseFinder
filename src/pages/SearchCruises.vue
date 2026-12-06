<script setup>
import { ref, computed, onMounted } from "vue";
const cruises = ref([]);
onMounted(async () => {
  const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/cruises`);
  cruises.value = await response.json();
});
const searchQuery = ref("");
const selectedDestination = ref("");
const selectedDeparture = ref("");
const selectedDuration = ref("");

function resetFilters() {
  searchQuery.value = "";
  selectedDestination.value = "";
  selectedDeparture.value = "";
  selectedDuration.value = "";
}

const filteredCruises = computed(() => {
  return cruises.value.filter((cruise) => {
    const matchesSearch =
      cruise.name
        .toLowerCase()
        .includes(searchQuery.value.trim().toLowerCase()) ||
      cruise.destination
        .toLowerCase()
        .includes(searchQuery.value.trim().toLowerCase());

    const matchesDestination =
      !selectedDestination.value ||
      cruise.destination === selectedDestination.value;

    const matchesDeparture =
      !selectedDeparture.value || cruise.departure === selectedDeparture.value;

    const matchesDuration =
      !selectedDuration.value || cruise.duration === selectedDuration.value;
    return (
      matchesSearch && matchesDestination && matchesDeparture && matchesDuration
    );
  });
});
</script>

<template>
  <main class="min-h-screen search-background text-white">
    <div class="mx-auto max-w-7xl px-6 py-10 text-center">
      <div class="bg-black/60 rounded-xl p-6 inline-block">
        <h1 class="text-4xl font-bold text-cyan-400">Search Cruises</h1>

        <p class="mt-4 text-lg text-gray-300">
          Browse the Cruises and find one that will work for you and your family
          vacation!
        </p>
        <div class="mt-6">
          <input
            type="text"
            placeholder="Search cruises by destination"
            v-model="searchQuery"
            class="w-full max-w-lg rounded-lg p-3 text-black bg-white"
          />
          <select
            v-model="selectedDestination"
            class="mt-4 w-full max-w-lg rounded-lg bg-purple-600 p-3 text-white"
          >
            <option value="">Select Destination</option>
            <option value="caribbean">Caribbean</option>
            <option value="bahamas">Bahamas</option>
            <option value="mexico">Mexico</option>
            <option value="puertorico">Puerto Rico</option>
          </select>
          <p v-if="filteredCruises.length === 0" class="mt-4 text-white">
            No Cruises were found for this destination. Please try one from the
            dropdown options.
          </p>
          <select
            v-model="selectedDeparture"
            class="mt-4 w-full max-w-lg rounded-lg bg-cyan-400 p-3 text-black"
          >
            <option value="">Select Departure Port</option>
            <option value="miami">Miami, FL</option>
            <option value="galveston">Galveston, TX</option>
            <option value="portcanaveral">Port Canaveral, FL</option>
            <option value="sanjuan">San Juan, PR</option>
          </select>
          <select
            v-model="selectedDuration"
            class="mt-4 w-full max-w-lg rounded-lg bg-purple-600 p-3 text-white cursor-pointer"
          >
            <option value="">Select Duration</option>
            <option :value="4">4 Nights</option>
            <option :value="5">5 Nights</option>
            <option :value="6">6 Nights</option>
            <option :value="7">7 Nights</option>
          </select>
          <button
            @click="resetFilters"
            class="mt-4 rounded-lg bg-red-600 px-6 py-3 text-white block mx-auto hover:bg-red-700 cursor-pointer"
          >
            Reset Filters
          </button>
          <div
            v-for="cruise in filteredCruises"
            :key="cruise.id"
            class="mt-6 rounded-xl bg-black/60 p-6 text-white"
          >
            <img
              :src="cruise.image"
              :alt="cruise.name"
              class="w-full max-w-lg mx-auto rounded-lg"
            />
            <h2 class="text-2xl font-bold text-cyan-400">
              {{ cruise.name }}
            </h2>
            <p class="mt-2 capitalize">Destination: {{ cruise.destination }}</p>
            <p>Duration: {{ cruise.duration }} Nights</p>
            <p>Departure Port: {{ cruise.departureName }}</p>
            <RouterLink
              :to="'/details/' + cruise.id"
              class="mt-4 inline-block rounded-lg bg-purple-600 px-6 py-3 text-white hover:bg-purple-500"
            >
              View Details
            </RouterLink>
            <a
              :href="cruise.website"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-4 ml-3 inline-block rounded-lg bg-cyan-400 px-6 py-3 text-black hover:bg-cyan-300"
            >
              Official Website
            </a>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
