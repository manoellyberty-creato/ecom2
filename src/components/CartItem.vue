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
      <p>Prix: {{ item.price }} $</p>
      <p>Quantité: {{ item.quantity }}</p>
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
  padding: 10px;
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
</style>
