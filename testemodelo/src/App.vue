<script>
import { useChallengeStore } from './stores/challengeStore'
export default {
  created() {
    useChallengeStore().fetchChallenges()
  }
}
</script>

<template>
  <header>
    <h1>Escape Room — Missão 404</h1>

    <nav>
      <RouterLink to="/">Desafios</RouterLink>
      <RouterLink to="/results">Resultados</RouterLink>
    </nav>
  </header>

  <RouterView />
</template>

<style scoped></style>
