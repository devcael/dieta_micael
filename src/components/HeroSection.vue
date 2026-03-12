<script setup>
import { nutritionalGoals } from '@/data/mealPlan'

const macros = [
  { label: 'VET', value: nutritionalGoals.vet },
  { label: 'Proteina', value: nutritionalGoals.protein },
  { label: 'Carboidratos', value: nutritionalGoals.carbs },
  { label: 'Gorduras', value: nutritionalGoals.fats },
  { label: 'Hidratacao', value: nutritionalGoals.hydration },
]
</script>

<template>
  <section class="hero">
    <div class="hero__bg-elements">
      <div class="hero__orb hero__orb--1"></div>
      <div class="hero__orb hero__orb--2"></div>
      <div class="hero__orb hero__orb--3"></div>
    </div>

    <div class="hero__content container">
      <div class="hero__badge">PROTOCOLO ATIVO</div>
      <h1 class="hero__title">
        Ciclo
        <span class="hero__title-highlight">90</span>
        /
        <span class="hero__title-highlight hero__title-highlight--alt">85</span>
      </h1>
      <p class="hero__subtitle">Plano Alimentar &amp; Protocolo de Treinamento</p>
      <p class="hero__description">
        Recomposição corporal com foco na preservação de massa magra e otimização da performance em
        treinamentos de força.
      </p>

      <div class="hero__macros">
        <div v-for="macro in macros" :key="macro.label" class="hero__macro-card">
          <span class="hero__macro-value">{{ macro.value }}</span>
          <span class="hero__macro-label">{{ macro.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: var(--space-3xl) 0 var(--space-2xl);
  overflow: hidden;
  background: var(--gradient-hero);
  min-height: 70vh;
  display: flex;
  align-items: center;
}

.hero__bg-elements {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.hero__orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.3;
}

.hero__orb--1 {
  width: 400px;
  height: 400px;
  background: var(--accent-primary);
  top: -10%;
  right: -5%;
  opacity: 0.12;
}

.hero__orb--2 {
  width: 300px;
  height: 300px;
  background: var(--accent-secondary);
  bottom: -10%;
  left: -5%;
  opacity: 0.1;
}

.hero__orb--3 {
  width: 200px;
  height: 200px;
  background: var(--accent-warning);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  opacity: 0.06;
}

.hero__content {
  position: relative;
  z-index: 1;
  text-align: center;
  animation: fadeInUp 0.8s ease forwards;
}

.hero__badge {
  display: inline-block;
  font-family: var(--font-title);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 3px;
  color: var(--accent-primary);
  background: var(--accent-primary-dim);
  border: 1px solid rgba(0, 212, 170, 0.2);
  padding: var(--space-xs) var(--space-lg);
  border-radius: var(--radius-full);
  margin-bottom: var(--space-lg);
}

.hero__title {
  font-family: var(--font-title);
  font-size: clamp(3rem, 8vw, 5.5rem);
  font-weight: 900;
  letter-spacing: 2px;
  color: var(--text-primary);
  line-height: 1.1;
  margin-bottom: var(--space-md);
}

.hero__title-highlight {
  background: var(--gradient-accent);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero__title-highlight--alt {
  background: var(--gradient-warm);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero__subtitle {
  font-family: var(--font-body);
  font-size: clamp(1rem, 2.5vw, 1.3rem);
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: var(--space-sm);
}

.hero__description {
  font-family: var(--font-body);
  font-size: 0.95rem;
  color: var(--text-muted);
  max-width: 560px;
  margin: 0 auto var(--space-2xl);
  line-height: 1.7;
}

.hero__macros {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-md);
}

.hero__macro-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-xs);
  background: var(--gradient-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--space-md) var(--space-lg);
  min-width: 130px;
  backdrop-filter: blur(10px);
  transition: all var(--transition-normal);
}

.hero__macro-card:hover {
  border-color: var(--border-glow);
  transform: translateY(-4px);
  box-shadow: var(--shadow-glow);
}

.hero__macro-icon {
  font-size: 1.4rem;
}

.hero__macro-value {
  font-family: var(--font-title);
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text-primary);
}

.hero__macro-label {
  font-family: var(--font-body);
  font-size: 0.7rem;
  font-weight: 500;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
}

@media (max-width: 600px) {
  .hero {
    min-height: auto;
    padding: var(--space-2xl) 0 var(--space-xl);
  }

  .hero__macros {
    gap: var(--space-sm);
  }

  .hero__macro-card {
    min-width: 100px;
    padding: var(--space-sm) var(--space-md);
  }

  .hero__macro-value {
    font-size: 0.75rem;
  }
}
</style>
