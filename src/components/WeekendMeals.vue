<script setup>
import { weekendMeals } from '@/data/mealPlan'
</script>

<template>
  <section class="weekend">
    <h2 class="weekend__title">Variacoes de Fim de Semana</h2>

    <div class="weekend__grid">
      <article
        v-for="(day, key) in weekendMeals"
        :key="key"
        class="weekend__card"
        :class="`weekend__card--${key}`"
      >
        <header class="weekend__card-header">
          <div>
            <h3 class="weekend__card-day">{{ day.label }}</h3>
            <p class="weekend__card-subtitle">{{ day.subtitle }}</p>
          </div>
        </header>

        <div class="weekend__card-meals">
          <div v-for="(meal, i) in day.meals" :key="i" class="weekend__meal">
            <h4 class="weekend__meal-name">{{ meal.name }}</h4>
            <ul class="weekend__meal-items">
              <li v-for="(item, j) in meal.items" :key="j">
                {{ item }}
              </li>
            </ul>
          </div>
        </div>

        <p v-if="day.note" class="weekend__card-note">
          {{ day.note }}
        </p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.weekend {
  padding-top: var(--space-2xl);
}

.weekend__title {
  font-family: var(--font-title);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--space-lg);
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.weekend__title-icon {
  font-size: 1.3rem;
}

.weekend__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-md);
}

.weekend__card {
  background: var(--gradient-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  transition: all var(--transition-normal);
  animation: fadeInUp 0.5s ease forwards;
  opacity: 0;
}

.weekend__card--saturday {
  animation-delay: 0.1s;
}

.weekend__card--sunday {
  animation-delay: 0.2s;
}

.weekend__card:hover {
  border-color: var(--border-glow);
  box-shadow: var(--shadow-glow);
  transform: translateY(-2px);
}

.weekend__card-header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  margin-bottom: var(--space-lg);
  padding-bottom: var(--space-md);
  border-bottom: 1px solid var(--border-color);
}

.weekend__card-emoji {
  font-size: 1.6rem;
}

.weekend__card-day {
  font-family: var(--font-title);
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
}

.weekend__card-subtitle {
  font-family: var(--font-body);
  font-size: 0.78rem;
  color: var(--text-muted);
  font-weight: 500;
}

.weekend__card-meals {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.weekend__meal-name {
  font-family: var(--font-body);
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--accent-primary);
  margin-bottom: var(--space-xs);
}

.weekend__meal-items {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.weekend__meal-items li {
  font-size: 0.82rem;
  color: var(--text-secondary);
  padding-left: var(--space-md);
  position: relative;
}

.weekend__meal-items li::before {
  content: '›';
  position: absolute;
  left: 0;
  color: var(--accent-primary);
  font-weight: 700;
}

.weekend__card-note {
  margin-top: var(--space-md);
  padding: var(--space-sm) var(--space-md);
  background: var(--accent-warning-dim);
  border-radius: var(--radius-sm);
  font-size: 0.78rem;
  color: var(--accent-warning);
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}
</style>
