import { defineStore } from "pinia";

export const useSavedCruisesStore = defineStore("savedCruises", {
  state: () => ({
    savedCruises: JSON.parse(localStorage.getItem("savedCruises") || "[]"),
  }),

  getters: {
    totalSaved: (state) => state.savedCruises.length,
  },

  actions: {
    saveCruise(cruise) {
      if (!this.savedCruises.some((item) => item.id === cruise.id)) {
        this.savedCruises.push(cruise);
        this.updateStorage();
      }
    },

    removeCruise(id) {
      this.savedCruises = this.savedCruises.filter(
        (cruise) => cruise.id !== id,
      );
      this.updateStorage();
    },

    updateStorage() {
      localStorage.setItem("savedCruises", JSON.stringify(this.savedCruises));
    },
  },
});
