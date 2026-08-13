<script setup>
import { ref, computed } from "vue";

const emit = defineEmits(["cancel", "confirm"]);
const isProcessing = ref(false);

const cardNumber = ref("");

// Logique de validation
const isCardValid = computed(() => cardNumber.value.length === 16);
const remainingChars = computed(() => 16 - cardNumber.value.length);

const pay = () => {
  if (!isCardValid.value) return; // Sécurité supplémentaire
  isProcessing.value = true;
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
      <div class="row">
        <input type="text" placeholder="Nom" required />
        <input type="text" placeholder="Prenom" required />
        <input type="email" placeholder="Email" required />
      </div>
      <div class="input-group">
        <input
          v-model="cardNumber"
          type="text"
          placeholder="Numéro de carte (16 chiffres)"
          required
          maxlength="16"
          pattern="[0-9]{16}"
          :class="{
            invalid: cardNumber.length > 0 && !isCardValid,
            valid: isCardValid,
          }"
        />

        <p v-if="cardNumber.length > 0 && !isCardValid" class="helper-text">
          Encore {{ remainingChars }} chiffres à saisir
        </p>
      </div>
      <div class="row">
        <input type="number" placeholder="MM/YY" required maxlength="5" />
        <input type="number" placeholder="CVV" required maxlength="3" />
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
  background-image: linear-gradient(144deg, #af40ff, #5b42f3 50%, #00ddeb);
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
  /* border-color: red; */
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
  background-image: linear-gradient(144deg, #af40ff, #5b42f3 50%, #00ddeb);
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

.back-link {
  font-size: xx-large;
}/* Rouge si incomplet */
.invalid {
  border-color: #ff4d4d !important;
}

/* Vert si 16 chiffres */
.valid {
  border-color: #2ecc71 !important;
  box-shadow: 0 0 5px rgba(46, 204, 113, 0.2);
}

/* Style du texte d'aide */
.helper-text {
  font-size: 0.8rem;
  color: #ff4d4d;
  margin-top: 5px;
  font-weight: 500;
}

/* Pour que les inputs soient bien empilés */
.input-group {
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
}

.row {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}
</style>
