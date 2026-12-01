import { defineStore } from 'pinia'

export const useUsersStore = defineStore('users', {

    state: () => ({
        userLogged: null,
        users: [
            {
                id: 1,
                name: 'user',
                password: 'user123'
            },
            {
                id: 2,
                name: 'admin',
                password: 'admin123'
            }
        ]
    }),

    getters: {
        getUsers: (state) => state.users,
        getUserLogged: (state) => state.userLogged,
        isUserLogin: (state) => state.userLogged !== null,
        isUserAdmin: (state) => state.userLogged && state.userLogged.name === 'admin'
    },

    actions: {
        login(username, password) {
            const user = this.users.find(user => user.name === username && user.password === password);
            if (user) {
                this.userLogged = user;
                return true;
            } else {
                return false;
            }
        },

        logout() {
            this.userLogged = null;
        }
    }

})