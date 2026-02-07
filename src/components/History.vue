<script setup>
const props = defineProps({
  history: Array
});
</script>

<template>
  <div class="history-section">
    <h3> Historique de vos achats</h3>
    
    <div v-if="history.length === 0" class="empty-history">
      Aucun achat effectué pour le moment.
    </div>

    <div v-else class="order-list">
      <div v-for="order in history" :key="order.id" class="order-card">
        <div class="order-header">
          <span class="date">📅 {{ order.date }}</span>
          <span class="total">Total: {{ order.total }} $</span>
        </div>
        <ul class="order-items">
          <li v-for="item in order.articles" :key="item.id">
            {{ item.title }} (x{{ item.quantity }})
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.history-section { margin-top: 40px; border-top: 2px dashed #ccc; padding-top: 20px; }
.order-card {
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
}
.order-header {
  display: flex;
  justify-content: space-between;
  font-weight: bold;
  border-bottom: 1px solid #eee;
  padding-bottom: 8px;
  margin-bottom: 10px;
}
.order-items { list-style: none; padding: 0; font-size: 0.9em; color: #555; }
.total { color: #2c3e50; }
</style>