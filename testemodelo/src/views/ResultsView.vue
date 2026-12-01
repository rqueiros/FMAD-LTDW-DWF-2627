
<template>
  <h2>Resultados da missão</h2>

  <div class="results">
    <p class="score">{{ points }} pontos</p>

    <p>
      {{ unlocked }} de {{ total }} desafios desbloqueados
    </p>

    <p v-if="total > 0 && unlocked === total">
      Parabéns! Conseguiste escapar!
    </p>

    <p v-else>
      Ainda estás preso na sala!
    </p>
  </div>
</template>

<script>
import { useChallengeStore } from '../stores/challengeStore'

export default {
  computed: {
    points() {
      return useChallengeStore().getPoints
    },

    unlocked() {
      return useChallengeStore().getUnlocked
    },

    total() {
      return useChallengeStore().getChallenges.length
    }
  }
}
</script>
