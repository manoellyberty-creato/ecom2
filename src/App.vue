<script setup>
import { ref, reactive, computed } from "vue";
import { useRouter } from "vue-router";
import Notification from "./components/Notification.vue";
import { authService } from "./services/authService";

 const router = useRouter();
    const isLoggedOut = () => {
        authService.logOut();
        router.push("/");
    };
// const isConnected = ref(false);
// const user = ref(null);
const panier = reactive({ cart: [] });

// const handleLogin = (userData) => {
//   isConnected.value = true;
//   user.value = userData;
//   router.push({ name: "navHome" });
// };

const addProduct = (product) => {
  const existing = panier.cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity++;
  } else {
    panier.cart.push({ ...product, quantity: 1 });
  }
  triggerNotify(`${product.title} ajouté au panier !`);
};

// Propriété calculée : compte uniquement les lignes du tableau
const uniqueItemsCount = computed(() => {
  return panier.cart.length;
});

const removeProduct = (productId) => {
  panier.cart = panier.cart.filter((item) => item.id !== productId);
};

const updateQuantity = (productId, change) => {
  const product = panier.cart.find((item) => item.id === productId);
  if (product) {
    product.quantity += change;

    // Si la quantité devient 0 ou moins, on retire le produit du panier
    if (product.quantity <= 0) {
      removeProduct(productId);
    }
  }
};

// États pour la notification
const showNotify = ref(false);
const notifyMessage = ref("");

const triggerNotify = (msg) => {
  notifyMessage.value = msg;
  showNotify.value = true;
};

const historique = ref([]);
const clearCart = () => {
  const nouvelleCommande = {
    id: Date.now(),
    date: new Date().toLocaleString(),
    articles: [...panier.cart], // Copie du panier actuel
    total: panier.cart
      .reduce((acc, item) => acc + item.price * item.quantity, 0)
      .toFixed(2),
  };

  // On l'ajoute à l'historique
  historique.value.unshift(nouvelleCommande);
  // 1. On vide le panier
  panier.cart = [];
  // 2. On prépare et affiche la notification
  notifyMessage.value = "Paiement réussi ! Merci de votre achat.";
  showNotify.value = true;
  triggerNotify("Paiement réussi ! Merci de votre commande.");
  // 3. On attend la fin de la barre de chargement (2s) avant de rediriger
  setTimeout(() => {
    showNotify.value = false;
    router.push({ name: "Products" });
  }, 2000);
};
</script>

<template>
  <div >
    <!-- <header v-if="isConnected"> -->
    <nav v-if="!$route.meta.hideNav">
      <h1>Shoppy</h1>
      <router-link :to="{ name: 'Home' }">Accueil</router-link>
      <router-link :to="{ name: 'Products' }">Produits</router-link>
      <router-link :to="{ name: 'Cart' }"
        >🛒
        <span v-if="uniqueItemsCount > 0" class="badge">
          {{ uniqueItemsCount }}
        </span>
      </router-link>
      <button @click="isLoggedOut" class="logout">logout</button>
    </nav>
    <!-- </header> -->

    <main>
      <div>
        <Transition name="fade">
          <Notification
            v-if="showNotify"
            :message="notifyMessage"
            @close="showNotify = false"  
          />
        </Transition>
        <router-view v-slot="{ Component }">
          <component
            :is="Component"
            :items="panier.cart"
            :history="historique"
            @add-to-cart="addProduct"
            @remove-from-cart="removeProduct"
            @update-quantity="updateQuantity"
            @payment-success="clearCart"
          />
        </router-view>
      </div>
    </main>
  </div>
</template>
<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family:
    "Inter",
    -apple-system,
    BlinkMacSystemFont,
    sans-serif;
  background-color: #f5f7fa;
  color: #2d3436;
}

nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 5%;
  background-color: #ffffff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 1000;
}

nav h1 {
  font-size: 1.5rem;
  background: linear-gradient(144deg, #af40ff, #5b42f3 50%, #00ddeb);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 800;
  letter-spacing: -1px;
}

nav a {
  text-decoration: none;
  color: #636e72;
  font-weight: 500;
  margin-left: 2rem;
  transition: color 0.3s ease;
  position: relative;
  font-weight: bold;
}

nav a:hover,
nav a.router-link-active {
  background: linear-gradient(144deg, #af40ff, #5b42f3 50%, #00ddeb);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.badge {
  position: absolute;
  top: -8px;
  right: -15px;
  background: linear-gradient(144deg, #af40ff, #5b42f3 50%, #00ddeb);
  color: white;
  font-size: 0.7rem;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: bold;
  box-shadow: 0 2px 5px rgba(255, 71, 87, 0.4);
}

main {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 20px;
}

.fade-enter-active {
  transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}
.fade-leave-active {
  transition: all 0.3s ease;
}
.fade-enter-from {
  transform: translateX(100px);
  opacity: 0;
}
.fade-leave-to {
  opacity: 0;
}
.logout{
  border: none;
  background-color: #fff;
}

</style>
