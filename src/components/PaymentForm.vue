<script setup>
import { ref } from "vue";

const emit = defineEmits(["cancel", "confirm"]);
const isProcessing = ref(false);

const pay = () => {
  isProcessing.value = true;
  // Simulation d'un délai bancaire de 2 secondes
  setTimeout(() => {
    isProcessing.value = false;
    emit("confirm");
  }, 3000);
};
</script>

<template>
  <div class="payment-container">
    <h3>Détails du paiement</h3>
    <form @submit.prevent="pay">
      <input
        type="text"
        placeholder="Numéro de carte (16 chiffres)"
        required
        maxlength="16"
        pattern="[0-9]{16}"
      />
      <div class="row">
        <input type="text" placeholder="MM/YY" required maxlength="5" />
        <input type="text" placeholder="CVV" required maxlength="3" />
      </div>

      <div class="btn-group">
        <button
          type="button"
          @click="emit('cancel')"
          :disabled="isProcessing"
          class="cancel-btn"
        >
          Annuler
        </button>
        <button type="submit" :disabled="isProcessing" class="pay-btn">
          {{ isProcessing ? "Validation..." : "Confirmer le paiement" }}
        </button>
      </div>
    </form>
  </div>
</template>
<style scoped>
.payment-container {
  max-width: 450px;
  margin: 40px auto;
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden; /* Pour que le header noir respecte l'arrondi */
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(0, 0, 0, 0.05);
}

/* Header Noir (Style "Cart View" de ton image) */
h3 {
  background: #1a1a1a;
  color: #ffffff;
  margin: 0;
  padding: 30px;
  font-size: 1.5rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 1px;
}

form {
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Inputs minimalistes et gras */
input {
  width: 100%;
  padding: 15px;
  border: 2px solid #f1f5f9;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 700;
  color: #000;
  transition: all 0.2s ease;
}

input:focus {
  outline: none;
  border-color: #6366f1; /* Violet de ton image */
  background: #f8fafc;
}

.row {
  display: flex;
  gap: 15px;
}

/* Zone d'action avec les couleurs vives */
.btn-group {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pay-btn {
  background: #6366f1; /* Violet vibrant */
  color: #ffffff;
  border: none;
  padding: 16px;
  border-radius: 50px; /* Forme "Pill" de ton image */
  font-weight: 900;
  text-transform: uppercase;
  font-size: 0.9rem;
  cursor: pointer;
  transition:
    transform 0.2s,
    background 0.2s;
}

.pay-btn:hover:not(:disabled) {
  background: #4f46e5;
  transform: scale(1.02);
}

.cancel-btn {
  background: transparent;
  color: #64748b;
  border: none;
  font-weight: 700;
  text-decoration: underline;
  font-size: 0.8rem;
  cursor: pointer;
}

.cancel-btn:hover {
  color: #f43f5e; /* Rose vif au survol */
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.qty-btn {
  background: linear-gradient(144deg, #af40ff, #5b42f3 50%, #00ddeb);
}

.back-link{
    font-size: xx-large;
}
</style>
