<script setup>
const props = defineProps({
  item: Object,
});

const emit = defineEmits(["remove", "update-qty"]);
</script>

<template>
  <div class="cart-item">
    <img :src="item.thumbnail" :alt="item.title" width="50" />
    <div class="info">
      <h4>Nom: {{ item.title }}</h4>
      <p><strong>Prix:</strong> {{ item.price }} $</p>
      <p><strong>Quantité:</strong> {{ item.quantity }}</p>
    </div>

    <div class="quantity-controls">
      <button @click="emit('update-qty', item.id, -1)" class="qty-btn">
        -
      </button>
      <button @click="emit('update-qty', item.id, 1)" class="qty-btn">+</button>
    </div>

    <div class="subtotal">{{ item.price }} $ x {{ item.quantity }}</div>

    <button @click="emit('remove', item.id)" class="del-btn">x</button>
  </div>
</template>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 15px; /* Un peu plus d'espace sur desktop */
  border-bottom: 1px solid #eee;
}
.info {
  flex-grow: 1;
}
.del-btn {
  color: gray;
  border: 1px solid gray;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: none;
  cursor: pointer;
}
.qty-btn {
  border: none;
  color: #fff;
  background: #000;
  width: 20px;
  height: 20px;
  border-radius: 50%;
}

.quantity-controls {
  display: flex;
  flex-direction: row;
  gap: 1rem;
}
@media (max-width: 600px) {
  .cart-item {
    flex-direction: column; /* On empile les éléments */
    align-items: flex-start; /* On aligne tout à gauche */
    gap: 15px;
    position: relative; /* Pour positionner le bouton 'x' */
  }

  .cart-item img {
    width: 50px; /* On agrandit un peu l'image sur mobile */
    height: auto;
  }

  .info {
    width: 100%;
  }

  .quantity-controls {
    width: 100%;
    justify-content: flex-start;
  }

  /* On place le bouton supprimer en haut à droite pour gagner de la place */
  .del-btn {
    position: absolute;
    top: 10px;
    right: 10px;
  }

  .subtotal {
    font-weight: bold;
    align-self: flex-end; /* On met le prix total à droite */
    width: 100%;
    text-align: right;
    border-top: 1px dashed #eee;
    padding-top: 10px;
  }
}
</style>
