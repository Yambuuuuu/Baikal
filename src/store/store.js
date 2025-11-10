import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  state: () => ({
    api: 'http://localhost:1452/'
  }),
  getters: {
  },
  actions: {

  },
})