<script setup>
import { onMounted } from "vue";

const props = defineProps({
  message: String,
});

const emit = defineEmits(["close"]);

onMounted(() => {
  // On signale au parent de fermer la notification après 2 secondes
  setTimeout(() => {
    emit("close");
  }, 1000);
});
</script>

<template>
  <div class="notification-container">
    <div class="notification-content">
      <span class="icon">✅</span>
      <p>{{ message }}</p>
    </div>
    <div class="progress-bar"></div>
  </div>
</template>

<style scoped>
.notification-container {
  position: fixed;
  top: 30px;
  right: 30px;
  width: 350px;
  background: linear-gradient(144deg, #af40ff, #5b42f3 50%, #00ddeb);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
  z-index: 10000;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.notification-content {
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
}

.icon {
  font-size: 1.5rem;
  /* On utilise le rose vif de ta capture pour l'icône */
  /* background: linear-gradient(144deg, #af40ff, #5b42f3 50%, #00ddeb); */
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
}

p {
  color: #ffffff;
  font-weight: 800; /* Très gras pour le style "Product title" */
  margin: 0;
  font-size: 0.95rem;
  letter-spacing: 0.5px;
}

/* La barre de progression colorée (Style dégradé de ton image) */
.progress-bar {
  height: 6px;
  background: #fff;
  width: 100%;
  animation: drain 5s linear forwards;
}

@keyframes drain {
  from {
    width: 100%;
  }
  to {
    width: 0%;
  }
}

/* Animation d'entrée "Pop" */
@keyframes popIn {
  0% {
    transform: scale(0.8) translateY(-20px);
    opacity: 0;
  }
  100% {
    transform: scale(1) translateY(0);
    opacity: 1;
  }
}

.notification-container {
  animation: popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
</style>
