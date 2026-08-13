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
      <p><strong>Price:</strong> {{ items.price }} $</p>
      <p><strong>Rating:</strong> ⭐{{ items.rating }}</p>
    </div>
    <router-link :to="{ name: 'products-details', params: { id: items.id } }">
      <button class="details-btn">Voir les détails</button>
    </router-link>
    <button class="details-btn1">
      🛒
      <span>Ajouter au panier</span>
    </button>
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
  font-family: bai;
}

.card:hover {
  transform: translateY(-5px);
}

.card-content {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 15px;
  flex-grow: 1;
}
a {
  text-decoration: none;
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
  padding: 12px;
  border-radius: 12px;
  font-weight: bold;
  font-size: 0.8rem;
  text-transform: uppercase;
  cursor: pointer;
  width: calc(100% - 30px);
  margin: 0 auto 10px auto;
  display: block;
}
.details-btn1 {
  background: #fff;
  color: #000;
  border: none;
  padding: 1px;
  border-radius: 12px;
  font-weight: bold;
  font-size: 2rem;
  text-transform: uppercase;
  cursor: pointer;
  text-align: center;
  width: calc(50% - 30px);
  margin: 0 auto 10px auto;
  display: block;
}

.details-btn1 span {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: small;
  background: linear-gradient(144deg, #af40ff, #5b42f3 50%, #00ddeb);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
@media (max-width: 480px) {
  h3 {
    font-size: 1.1rem;
  }

  .card-content {
    padding: 10px;
  }
}
</style>
