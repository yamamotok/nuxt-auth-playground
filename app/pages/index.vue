<script setup lang="ts">
const { loggedIn, user, clear: clearSession } = useUserSession()

const userName = computed(() => user.value?.name ?? 'Unknown')

async function logout() {
  await clearSession()
  await navigateTo('/login')
}
</script>

<template>
  <section>
    <h1>Hello World</h1>
    <p v-if="loggedIn">User Name: {{ userName }}</p>
    <button v-if="loggedIn" @click="logout">Logout</button>
  </section>
</template>
