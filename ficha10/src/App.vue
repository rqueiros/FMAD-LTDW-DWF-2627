<script>
import { RouterLink, RouterView } from 'vue-router'
import { useUsersStore } from './stores/users.js'
export default {
  name: 'App',
  data() {
    return {
      usersStore: useUsersStore()
    }
  },
  methods: {
    logout() {
      this.usersStore.logout()
      this.$router.push({ name: 'login' });
    }
  } 

}
</script>

<template>
  <h1>Games APP</h1>

  <!--Menu do login-->
  <p v-if="!usersStore.isUserLogin">
    <RouterLink :to="{ name: 'login' }">Login</RouterLink>
  </p>
  <p v-else>
    Welcome, {{ usersStore.getUserLogged.name }}!
    <RouterLink :to="{ name: 'games' }">Games</RouterLink>

    <span v-if="usersStore.isUserAdmin"> | 
      <RouterLink :to="{ name: 'admin' }">Admin</RouterLink>
    </span> 

    <p>
      <button @click="logout">Logout</button>
    </p>

  </p>
  <!--Menu com outras opções-->


  <!--Local onde os componentes vão renderizar os seus templates-->
  <p>
    <RouterView />
  </p>

</template>

<style scoped></style>
