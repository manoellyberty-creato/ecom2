<script setup>
import { ref, onMounted } from "vue";
import ProductCard from "@/components/ProductCard.vue";

const data = ref([]);
const loading = ref(true);
const error = ref(null);

const url = "https://dummyjson.com/products";

async function loadProducts() {
  try {
    const response = await fetch(url);
    const result = await response.json();
    console.log(result);
    data.value = result.products;
    console.log(data.value);
  } catch (err) {
    error.value = err.message;
  }
  loading.value = false;
}
onMounted(() => {
  loadProducts();
});
</script>

<template>
  <div class="products-page">
    <header class="page-header">
      <h1>Nos produits</h1>
    </header>

    <div>
      <div v-if="loading" class="loader-container">
        <div class="spinner"></div>
        <p>Recherche des meilleurs articles</p>
      </div>
      <div v-else class="all-products">
        <ProductCard v-for="el in data" :items="el" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.products-page {
  background-color: #f0f2f5; 
  min-height: 100vh;
  padding: 60px 20px;
}

.page-header {
  text-align: center;
  margin-bottom: 60px;
}

.page-header h1 {
  font-size: 2.2rem;
  color: #1a1a1a; 
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -1px;
}

.all-products {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 40px;
}

.loader-container {
  text-align: center;
  padding: 100px 0;
  color: #666;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #fff;
  border-top: 4px solid #794be4; 
  border-radius: 50%;
  margin: 0 auto 20px;
  animation: spin 1s linear infinite;
}

@keyframes spin {l
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@media (max-width: 768px) {
  .page-header h1 { font-size: 1.8rem; }
  .all-products { gap: 20px; }
}
</style>