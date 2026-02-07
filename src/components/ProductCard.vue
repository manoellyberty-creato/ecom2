<script setup>
import { defineProps } from "vue";

const props = defineProps({
  items: {
    type: Object,
    required: true,
  },
});
</script>

<template>
  <div class="card">
    <div class="image-container">
      <img :src="items.thumbnail" alt="" />
    </div>

    <div class="card-content">
      <h3>{{ items.title }}</h3>
      <p>Price: {{ items.price }} $</p>
      <p>Rating: {{ items.rating }}</p>
    </div>
    <router-link :to="{ name: 'products-details', params: { id: items.id } }">
      <button class="details-btn">Voir les détails</button>
    </router-link>
  </div>
</template>

<style scoped>
.card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  transition: transform 0.3s;
  padding-bottom: 10px;
}

.card:hover {
  transform: translateY(-5px);
}

.card-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 25px;
  flex-grow: 1;
}

h3 {
  font-size: 1.4rem;
  font-weight: 900;
  color: #000;
  margin: 10px 0;
  line-height: 1.1;
}

/* Bloc du bas Violet/Dégradé */
.price-block {
  background: linear-gradient(135deg, #6366f1, #a855f7);
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
}

.price-text {
  font-size: 1.5rem;
  font-weight: 800;
}

.details-btn {
  background: linear-gradient(144deg, #af40ff, #5b42f3 50%, #00ddeb);
  color: #fff;
  border: none;
  padding: 20px 15px;
  border-radius: 20px;
  font-weight: bold;
  font-size: 0.7rem;
  text-transform: uppercase;
  cursor: pointer;
  margin-left: 100px;
}
</style>
