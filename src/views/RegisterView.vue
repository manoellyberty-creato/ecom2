<!-- <script setup>
import { ref } from 'vue';

const emit = defineEmits(['login-success']);
const email = ref('');
const password = ref('');

const onSubmit = () => {
  // Simuler une validation
  if(email.value !== '' && password.value !== '') {
    emit('login-success', { name: email.value });
  }
};
</script>

<template>
  <div class="login-page">
    <h1>Bienvenue - Veuillez vous connecter</h1>
    <form @submit.prevent="onSubmit">
      <input v-model="email" type="email" placeholder="Email" required>
      <input v-model="password" type="password" placeholder="Mot de passe" required>
      <button type="submit">Entrer dans la boutique</button>
    </form>
    <router-link to="/register">Pas encore de compte ? S'inscrire</router-link>
  </div>
</template> -->

<script setup>


</script>


<template>



</template>


<style scoped>


</style>