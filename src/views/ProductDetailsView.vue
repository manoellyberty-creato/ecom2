<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const loading = ref(true);
const error = ref(null);
const prod = ref(null);
const url = `https://dummyjson.com/products/${route.params.id}`;

async function loadProducts() {
  try {
    const response = await fetch(url);
    const result = await response.json();
    console.log(result);
    prod.value = result;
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
  if (prod.value) {
    emit("add-to-cart", prod.value);
  } else {
    console.error("hijuhgiuhiuhg");
  }
}
</script>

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
          ⭐{{ prod.rating }}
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

.master-container {
  display: flex;
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  max-width: 100%; 
  margin: 10px;    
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
  background-color: transparent;
  font-size: 1.5rem;
  align-self: flex-start; 
  margin-bottom: 10px;
  cursor: pointer;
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
@media (max-width: 900px) {
  .master-container {
    flex-direction: column-reverse; 
  }

  .image-block {
    width: 100%;
    height: 300px; 
  }

  .info-card {
    padding: 20px; 
  }

  .info-card h1 {
    font-size: 1.8rem; 
  }

  .price {
    font-size: 1.8rem;
    margin-bottom: 15px;
  }

  .close-btn {
    margin-right: 0; 
  }
}

</style>
