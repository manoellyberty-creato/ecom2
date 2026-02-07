<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const data = ref([]);
const loading = ref(true);
const error = ref(null);
const prod = ref(null);
const url = "https://dummyjson.com/products";

async function loadProducts() {
  try {
    const response = await fetch(url);
    const result = await response.json();
    console.log(result);
    data.value = result.products;
    console.log(data.value);
    prod.value = data.value.find((p) => p.id === Number(route.params.id));
    console.log("kjfkjhkfjhskjf", prod.value);
  } catch (err) {
    error.value = err.message;
  }
  loading.value = false;
}
onMounted(() => {
  loadProducts();
});

const emit = defineEmits(["add-to-cart"]);

function addCart() {
  console.log("treejureniunv");
  if (prod.value) {
    emit("add-to-cart", prod.value);
  } else {
    console.error("hijuhgiuhiuhg");
  }
}
</script>

<!-- <template>
  <div class="details-page">
    <div v-if="loading" class="loader">Chargement du produit...</div>
    
    <div v-else-if="prod" class="product-container">
      <div class="image-section">
        <div class="badge-discount">-{{ Math.round(prod.discountPercentage) }}%</div>
        <img :src="prod.thumbnail" :alt="prod.title" class="main-image"/>
      </div>

      <div class="info-section">
        <nav class="breadcrumb">{{ prod.category }} / {{ prod.brand }}</nav>
        <h1>{{ prod.title }}</h1>
        
        <div class="rating">
          <span class="stars">⭐ {{ prod.rating }}</span>
          <span class="stock" :class="{ 'low-stock': prod.stock < 10 }">
            {{ prod.stock }} en stock
          </span>
        </div>

        <p class="description">{{ prod.description }}</p>

        <div class="price-container">
          <span class="current-price">{{ prod.price }} $</span>
        </div>

        <div class="actions">
          <button @click="addCart" class="add-btn">
            🛒 Ajouter au panier
          </button>
          <button @click="$router.back()" class="back-link">
            Retour aux produits
          </button>
        </div>
      </div>
    </div>

    <div v-else class="error-msg">Produit non trouvé</div>
  </div>
</template> -->

<template>
  <div class="details-page">
    <div v-if="prod" class="master-container">
      <div class="info-card">
        <button @click="$router.back()" class="close-btn">←</button>
        <h2 class="brand-title">{{ prod.brand }}</h2>
        <h1 class="product-title">{{ prod.title }}</h1>
        <p class="price">${{ prod.price }}</p>
        <p>
          <strong>{{ prod.stock }} in stock</strong>
        </p>

        <div class="color-picker">
          <span class="dot red"></span>
          <span class="dot blue"></span>
          <span class="dot green"></span>
          <span class="dot orange"></span>
        </div>

        <p class="description">{{ prod.description }}</p>

        <button @click="addCart" class="add-btn">ADD TO CART</button>
      </div>

      <div class="image-block">
        <div class="image-bg">
          <img
            :src="prod.thumbnail"
            :alt="prod.title"
            class="main-image animated-x"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* .details-page {
  max-width: 1000px;
  margin: 40px auto;
  padding: 20px;
  font-family: 'Inter', sans-serif;
}

.product-container {
  display: flex;
  gap: 50px;
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
}

.image-section {
  flex: 1;
  position: relative;
}

.main-image {
  width: 100%;
  height: auto;
  border-radius: 10px;
  object-fit: cover;
}

.badge-discount {
  position: absolute;
  top: 10px;
  left: 10px;
  background: #ff4757;
  color: white;
  padding: 5px 12px;
  border-radius: 20px;
  font-weight: bold;
  z-index: 1;
}

.info-section {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.breadcrumb {
  text-transform: uppercase;
  font-size: 0.8rem;
  color: #aeb4b7;
  letter-spacing: 1px;
  margin-bottom: 10px;
}

h1 {
  font-size: 2rem;
  color: #2d3436;
  margin-bottom: 15px;
}

.rating {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.stars {
  background: #f1f2f6;
  padding: 4px 10px;
  border-radius: 5px;
  font-weight: bold;
}

.stock {
  font-size: 0.9rem;
  color: #2ed573;
}

.low-stock { color: #ffa502; }

.description {
  
}

.current-price {
  font-size: 2.5rem;
  font-weight: 800;
  color: #2d3436;
  display: block;
  margin-bottom: 30px;
}

.actions {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.add-btn {
  background: #42b983;
  color: white;
  border: none;
  padding: 18px;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s, background 0.2s;
}

.add-btn:hover {
  background: #3aa876;
  transform: translateY(-2px);
}



@media (max-width: 768px) {
  .product-container {
    flex-direction: column;
    padding: 15px;
  }
} */

.master-container {
  display: flex;
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.info-card {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 40px;
  background: white;
}

.info-card h1 {
  font-size: 2.5rem;
  font-weight: 900;
  color: #000;
  margin-bottom: 20px;
}

/* Section prix stylisée */
.price-section {
  background: #f43f5e; /* Rose vif de l'image */
  color: white;
  padding: 30px;
  margin: 20px -40px -40px -40px; /* Colle au bord */
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.add-btn {
  background: linear-gradient(144deg, #af40ff, #5b42f3 50%, #00ddeb);
  color: #fff;
  border-radius: 30px;
  padding: 12px 25px;
  font-weight: 800;
  border: none;
}
.close-btn {
  border: none;
  background-color: #fff;
  font-size: xx-large;
  margin-right: 750px;
  margin-bottom: 20px;
}
.price {
  font-size: xx-large;
  font-weight: bold;
  font-size: 2.5rem;
  font-weight: 800;
  display: block;
  margin-bottom: 30px;
  background: linear-gradient(144deg, #af40ff, #5b42f3 70%, #00ddeb);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.description {
  line-height: 1.6;
  color: #636e72;
  margin-bottom: 30px;
}
</style>
