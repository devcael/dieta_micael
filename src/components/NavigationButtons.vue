<script setup>
defineProps({
  activeView: {
    type: String,
    required: true,
  },
})

defineEmits(['update:activeView'])
</script>

<template>
  <nav class="nav-buttons container">
    <button
      id="btn-receitas"
      class="nav-btn"
      :class="{ 'nav-btn--active': activeView === 'meals' }"
      @click="$emit('update:activeView', 'meals')"
    >
      <span class="nav-btn__text">Receitas por Turno</span>
      <span class="nav-btn__hint">Cardápio estruturado</span>
    </button>

    <button
      id="btn-dispensa"
      class="nav-btn"
      :class="{ 'nav-btn--active': activeView === 'pantry' }"
      @click="$emit('update:activeView', 'pantry')"
    >
      <span class="nav-btn__text">Dispensa</span>
      <span class="nav-btn__hint">Lista de compras semanal</span>
    </button>
  </nav>
</template>

<style scoped>
.nav-buttons {
  display: flex;
  gap: var(--space-md);
  padding-top: var(--space-2xl);
  padding-bottom: var(--space-xl);
  position: sticky;
  top: 0;
  z-index: 100;
  background: linear-gradient(to bottom, var(--bg-primary) 60%, transparent);
  backdrop-filter: blur(12px);
}

.nav-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-xs);
  padding: var(--space-lg) var(--space-md);
  background: var(--gradient-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-normal);
  position: relative;
  overflow: hidden;
  font-family: var(--font-body);
}

.nav-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--gradient-accent);
  opacity: 0;
  transition: opacity var(--transition-normal);
}

.nav-btn:hover {
  border-color: var(--border-glow);
  transform: translateY(-2px);
  box-shadow: var(--shadow-glow);
}

.nav-btn--active {
  border-color: var(--accent-primary);
  color: var(--text-primary);
}

.nav-btn--active::before {
  opacity: 0.08;
}

.nav-btn--active .nav-btn__icon {
  transform: scale(1.15);
}

.nav-btn--active .nav-btn__text {
  color: var(--accent-primary);
}

.nav-btn__icon {
  font-size: 1.8rem;
  position: relative;
  z-index: 1;
  transition: transform var(--transition-normal);
}

.nav-btn__text {
  font-family: var(--font-title);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: var(--text-primary);
  position: relative;
  z-index: 1;
  transition: color var(--transition-normal);
}

.nav-btn__hint {
  font-size: 0.72rem;
  color: var(--text-muted);
  position: relative;
  z-index: 1;
}

@media (max-width: 480px) {
  .nav-buttons {
    gap: var(--space-sm);
    padding-top: var(--space-lg);
  }

  .nav-btn {
    padding: var(--space-md) var(--space-sm);
  }

  .nav-btn__text {
    font-size: 0.75rem;
  }
}
</style>
