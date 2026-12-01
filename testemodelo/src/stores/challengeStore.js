
import { defineStore } from 'pinia'
import * as api from '../api/api'

const CHALLENGE_API_BASE_URL = "http://localhost:3000"

export const useChallengeStore = defineStore('challengeStore', {
  state: () => ({
    challenges: []
  }),

  getters: {
    getChallenges() {
      return this.challenges
    },

    getPoints() {
      return this.challenges
        .filter(c => c.unlocked)
        .reduce((total, c) => total + c.points, 0)
    },

    getUnlocked() {
      return this.challenges
        .filter(c => c.unlocked).length
    }
  },

  actions: {
    async fetchChallenges() {
      const data = await api.get(CHALLENGE_API_BASE_URL, 'challenges')
      this.challenges = data
    },

    async unlockChallenge(id) {
      await api.patch(CHALLENGE_API_BASE_URL, `challenges/${id}`, { unlocked: true })
      const challenge = this.challenges.find(c => c.id === id)
      challenge.unlocked = true
    }
  }
})
