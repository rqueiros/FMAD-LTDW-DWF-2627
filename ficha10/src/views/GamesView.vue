<template>
    <div>
        GAMES VIEW
    </div>
</template>

<script>
    import { useGamesStore } from '../stores/games.js'
    export default {
        name: 'GamesView',
        data() {
            return {
                gamesStore: useGamesStore()
            }
        },
        created() {
            this.gamesStore.loadGames();
        }
    }
</script>

<style lang="scss" scoped>

</style>