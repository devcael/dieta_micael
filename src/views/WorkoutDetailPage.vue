<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { workouts, cardio } from '@/data/mealPlan'

const route = useRoute()

const workout = computed(() =>
  workouts.find((w) => w.id === route.params.id),
)
</script>

<template>
  <div class="page">
    <header class="page__header container">
      <router-link to="/" class="page__back">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Voltar
      </router-link>
    </header>

    <main v-if="workout" class="page__body container">
      <div class="workout-header">
        <h1 class="workout-header__title">{{ workout.name }}</h1>
        <span class="workout-header__sub">{{ workout.subtitle }}</span>
        <span class="workout-header__day">{{ workout.day }}</span>
      </div>

      <section class="exercises">
        <h2 class="exercises__title">Exercicios</h2>
        <div class="exercises__list">
          <div
            v-for="(ex, i) in workout.exercises"
            :key="i"
            class="exercise"
            :class="{ 'exercise--new': ex.isNew }"
            :style="{ animationDelay: `${i * 0.06}s` }"
          >
            <div class="exercise__left">
              <span class="exercise__index">{{ String(i + 1).padStart(2, '0') }}</span>
              <div class="exercise__info">
                <span class="exercise__name">{{ ex.name }}</span>
                <span v-if="ex.note" class="exercise__note">{{ ex.note }}</span>
              </div>
            </div>
            <div class="exercise__right">
              <span class="exercise__sets">{{ ex.sets }}</span>
              <span v-if="ex.isNew" class="exercise__badge">NOVO</span>
            </div>
          </div>
        </div>
      </section>

      <section class="cardio-section">
        <h2 class="cardio-section__title">Plano de Cardio</h2>
        <div class="cardio-grid">
          <div
            v-for="(c, i) in cardio"
            :key="i"
            class="cardio-card"
            :style="{ animationDelay: `${i * 0.1 + 0.3}s` }"
          >
            <h3 class="cardio-card__modality">{{ c.modality }}</h3>
            <div class="cardio-card__row">
              <span class="cardio-card__label">Quando</span>
              <span class="cardio-card__value">{{ c.when }}</span>
            </div>
            <div class="cardio-card__row">
              <span class="cardio-card__label">Metodo</span>
              <span class="cardio-card__value">{{ c.method }}</span>
            </div>
            <div class="cardio-card__row">
              <span class="cardio-card__label">Objetivo</span>
              <span class="cardio-card__value cardio-card__value--accent">{{ c.objective }}</span>
            </div>
          </div>
        </div>
      </section>
    </main>

    <div v-else class="page__body container">
      <p class="page__empty">Treino nao encontrado.</p>
    </div>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  background: var(--bg-primary);
}

.page__header {
  padding: var(--space-lg) var(--space-lg) 0;
}

.page__back {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  font-family: var(--font-body);
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-muted);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.page__back:hover {
  color: var(--accent-secondary);
}

.page__body {
  padding: var(--space-xl) var(--space-lg) var(--space-3xl);
}

.page__empty {
  color: var(--text-muted);
  text-align: center;
  padding-top: var(--space-3xl);
}

/* Workout header */
.workout-header {
  margin-bottom: var(--space-xl);
  animation: fadeInUp 0.5s ease forwards;
}

.workout-header__title {
  font-family: var(--font-title);
  font-size: clamp(1.5rem, 5vw, 2.2rem);
  font-weight: 900;
  color: var(--text-primary);
  line-height: 1.2;
  margin-bottom: var(--space-xs);
}

.workout-header__sub {
  font-family: var(--font-body);
  font-size: 0.95rem;
  color: var(--accent-secondary);
  font-weight: 600;
  display: block;
  margin-bottom: 2px;
}

.workout-header__day {
  font-family: var(--font-body);
  font-size: 0.82rem;
  color: var(--text-muted);
}

/* Exercises */
.exercises {
  margin-bottom: var(--space-2xl);
}

.exercises__title {
  font-family: var(--font-title);
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--space-lg);
}

.exercises__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.exercise {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  background: var(--gradient-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  transition: all var(--transition-normal);
  animation: fadeInUp 0.4s ease forwards;
  opacity: 0;
}

.exercise:hover {
  border-color: rgba(124, 92, 252, 0.25);
  transform: translateX(4px);
}

.exercise--new {
  border-color: rgba(124, 92, 252, 0.15);
}

.exercise__left {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  flex: 1;
}

.exercise__index {
  font-family: var(--font-title);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--text-muted);
  min-width: 22px;
  margin-top: 3px;
}

.exercise__info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.exercise__name {
  font-family: var(--font-body);
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-primary);
}

.exercise__note {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.exercise__right {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  flex-shrink: 0;
}

.exercise__sets {
  font-family: var(--font-title);
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--accent-secondary);
}

.exercise__badge {
  font-family: var(--font-title);
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 1px;
  color: var(--accent-secondary);
  background: var(--accent-secondary-dim);
  padding: 2px var(--space-sm);
  border-radius: var(--radius-full);
}

/* Cardio */
.cardio-section__title {
  font-family: var(--font-title);
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--space-lg);
}

.cardio-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-md);
}

.cardio-card {
  background: var(--gradient-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  transition: all var(--transition-normal);
  animation: fadeInUp 0.4s ease forwards;
  opacity: 0;
}

.cardio-card:hover {
  border-color: var(--border-glow);
  transform: translateY(-2px);
  box-shadow: var(--shadow-glow);
}

.cardio-card__modality {
  font-family: var(--font-title);
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--space-md);
  padding-bottom: var(--space-sm);
  border-bottom: 1px solid var(--border-color);
}

.cardio-card__row {
  margin-bottom: var(--space-sm);
}

.cardio-card__label {
  font-family: var(--font-title);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1px;
  color: var(--text-muted);
  text-transform: uppercase;
  display: block;
  margin-bottom: 2px;
}

.cardio-card__value {
  font-family: var(--font-body);
  font-size: 0.82rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.cardio-card__value--accent {
  color: var(--accent-primary);
  font-weight: 600;
}

@media (max-width: 500px) {
  .exercise {
    flex-direction: column;
    align-items: flex-start;
  }

  .exercise__right {
    padding-left: 38px;
  }
}
</style>
