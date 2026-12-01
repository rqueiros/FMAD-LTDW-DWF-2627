
<template>
  <div class="challenge">
    <h3>{{ challenge.name }}</h3>
    <p>{{ challenge.points }} pontos</p>

    <div v-if="!challenge.unlocked">
      <input
        type="text"
        v-model="code"
        placeholder="Introduzir código"
      />

      <button @click="validateCode">
        Validar
      </button>
    </div>

    <div v-else class="unlocked">
      ✓ Desbloqueado
    </div>
  </div>
</template>

<script>
import { useChallengeStore } from '../stores/challengeStore'

export default {
  props: {
    challenge: {
      type: Object,
      required: true
    }
  },

  data() {
    return {
      code: ''
    }
  },

  methods: {
    validateCode() {
      if (this.code === this.challenge.code) {
        useChallengeStore().unlockChallenge(this.challenge.id)
      } else {
        alert('Código incorreto!')
      }
    }
  }
}
</script>
