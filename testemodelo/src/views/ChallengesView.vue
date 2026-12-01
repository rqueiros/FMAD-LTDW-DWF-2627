
<template>
  <h2>Desafios</h2>

  <Challenge
    v-for="challenge in challenges"
    :key="challenge.id"
    :challenge="challenge"
  />
</template>

<script>
import Challenge from '../components/Challenge.vue'
import { useChallengeStore } from '../stores/challengeStore'

export default {
  components: {
    Challenge
  },

  computed: {
    challenges() {
      return useChallengeStore().getChallenges
    }
  }
}
</script>
