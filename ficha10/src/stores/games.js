import { defineStore } from 'pinia'

export const useGamesStore = defineStore('games', {

    state: () => ({ 
        games: [],
        gamesStatus: []
    }),
    getters: { },
    actions: { 

        // Carregar os jogos que estão no public/games.json
        async loadGames() {
            try {
                const response = await fetch('/games.json');
                if (!response.ok) {
                    throw new Error('Failed to load games data');
                }
                const data = await response.json();
                this.games = data;
            } catch (error) {
                console.error(error);
            }
        }
    }
})