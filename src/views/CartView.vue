<script setup>
import { ref, computed } from "vue";
import CartItem from "@/components/CartItem.vue";
import PaymentForm from "@/components/PaymentForm.vue";
import History from "@/components/History.vue";

const props = defineProps({
  items: Array,
  history: Array, // Reçoit le panier de App.vue
});

const emit = defineEmits([
  "remove-from-cart",
  "update-quantity",
  "payment-success",
]);

const total = computed(() => {
  return props.items
    .reduce((acc, item) => acc + item.price * item.quantity, 0)
    .toFixed(2);
});

const isPaying = ref(false);
</script>

<template>
  <div class="page-container">
    <h1>Mon Panier</h1>
    <div v-if="items.length === 0">
      <span class="panier"
        ><svg
          xmlns="http://www.w3.org/2000/svg"
          height="100px"
          viewBox="0 -960 960 960"
          width="100px"
          fill="#1f1f1f"
        >
          <path
            d="M223.5-103.5Q200-127 200-160t23.5-56.5Q247-240 280-240t56.5 23.5Q360-193 360-160t-23.5 56.5Q313-80 280-80t-56.5-23.5Zm400 0Q600-127 600-160t23.5-56.5Q647-240 680-240t56.5 23.5Q760-193 760-160t-23.5 56.5Q713-80 680-80t-56.5-23.5ZM246-720l96 200h280l110-200H246Zm-38-80h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Zm134 280h280-280Z"
          /></svg></span
      ><span class="msg">Votre panier est vide.</span>
      <router-link to="/products">Voir les produits</router-link>
    </div>
    <div v-else>
      <div v-if="!isPaying">
        <div class="cart-list">
          <CartItem
            v-for="product in items"
            :key="product.id"
            :item="product"
            @remove="$emit('remove-from-cart', $event)"
            @update-qty="(id, change) => $emit('update-quantity', id, change)"
          />
        </div>
        <div class="cart-footer">
          <h3>Total : {{ total }} $</h3>
          <button @click="isPaying = true" class="checkout-btn">
            Passer au paiement
          </button>
        </div>
      </div>
      <div v-else>
        <button @click="isPaying = false" class="back-link">←</button>
        <PaymentForm
          @cancel="isPaying = false"
          @confirm="$emit('payment-success')"
        />
      </div>
    </div>
    <History :history="history" />
  </div>
</template>
<style scoped>
.cart-container {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

/* Header Noir comme l'image */
.cart-header {
  background: #1a1a1a;
  color: white;
  padding: 30px;
}

.cart-header h1 {
  font-size: 1.8rem;
  font-weight: 800;
}

.cart-item {
  border-bottom: 1px solid #eee;
  padding: 20px;
}

.checkout-btn {
  background: linear-gradient(144deg, #af40ff, #5b42f3 50%, #00ddeb);
  color: white;
  width: 100%;
  padding: 15px;
  border-radius: 30px;
  font-weight: 800;
  margin-top: 20px;
  border: none;
}

.back-link {
  border: none;
  background-color: #f0f2f5;
  font-size: xx-large;
}

span {
  width: 20rem;
}
</style>
