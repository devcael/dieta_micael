<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { weekdayMeals, weekendMeals } from '@/data/mealPlan'

const route = useRoute()

const meal = computed(() =>
  weekdayMeals.find((m) => m.id === route.params.id),
)

const weekendRelated = computed(() => {
  if (!meal.value) return null
  const id = meal.value.id
  const result = []
  for (const [, day] of Object.entries(weekendMeals)) {
    const matching = day.meals.filter(
      (m) =>
        m.name.toLowerCase().includes(meal.value.name.toLowerCase().split('/')[0].trim().split(' ')[0]) ||
        meal.value.name.toLowerCase().includes(m.name.toLowerCase().split('/')[0].trim().split(' ')[0]),
    )
    if (matching.length > 0) {
      result.push({ label: day.label, subtitle: day.subtitle, meals: matching, note: day.note })
    }
  }
  return result.length > 0 ? result : null
})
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

    <main v-if="meal" class="page__body container">
      <div class="meal-header">
        <h1 class="meal-header__title">{{ meal.name }}</h1>
        <span class="meal-header__time">{{ meal.time }}</span>
      </div>

      <ul class="item-list">
        <li
          v-for="(item, i) in meal.items"
          :key="i"
          class="item-card"
          :style="{ animationDelay: `${i * 0.08}s` }"
        >
          <div class="item-card__dot"></div>
          <div class="item-card__content">
            <span class="item-card__name">{{ item.name }}</span>
            <span class="item-card__qty">{{ item.qty }}</span>
            <span v-if="item.detail" class="item-card__detail">{{ item.detail }}</span>
          </div>
        </li>
      </ul>

      <div v-if="meal.note" class="note-box">
        {{ meal.note }}
      </div>

      <section v-if="weekendRelated" class="weekend-section">
        <h2 class="weekend-section__title">Variacao de Fim de Semana</h2>
        <div
          v-for="day in weekendRelated"
          :key="day.label"
          class="weekend-card"
        >
          <h3 class="weekend-card__day">{{ day.label }}</h3>
          <span class="weekend-card__sub">{{ day.subtitle }}</span>
          <div v-for="(m, j) in day.meals" :key="j" class="weekend-card__meal">
            <h4 class="weekend-card__meal-name">{{ m.name }}</h4>
            <ul>
              <li v-for="(item, k) in m.items" :key="k">{{ item }}</li>
            </ul>
          </div>
          <p v-if="day.note" class="weekend-card__note">{{ day.note }}</p>
        </div>
      </section>
    </main>

    <div v-else class="page__body container">
      <p class="page__empty">Refeicao nao encontrada.</p>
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
  color: var(--accent-primary);
}

.page__body {
  padding: var(--space-xl) var(--space-lg) var(--space-3xl);
}

.page__empty {
  color: var(--text-muted);
  text-align: center;
  padding-top: var(--space-3xl);
}

/* Meal header */
.meal-header {
  margin-bottom: var(--space-xl);
  animation: fadeInUp 0.5s ease forwards;
}

.meal-header__title {
  font-family: var(--font-title);
  font-size: clamp(1.5rem, 5vw, 2.2rem);
  font-weight: 900;
  color: var(--text-primary);
  line-height: 1.2;
  margin-bottom: var(--space-xs);
}

.meal-header__time {
  font-family: var(--font-body);
  font-size: 0.88rem;
  color: var(--accent-primary);
  font-weight: 600;
}

/* Item list */
.item-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  margin-bottom: var(--space-xl);
}

.item-card {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  background: var(--gradient-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  transition: all var(--transition-normal);
  animation: fadeInUp 0.4s ease forwards;
  opacity: 0;
}

.item-card:hover {
  border-color: var(--border-glow);
  transform: translateX(4px);
}

.item-card__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent-primary);
  margin-top: 8px;
  flex-shrink: 0;
  box-shadow: 0 0 8px rgba(0, 212, 170, 0.3);
}

.item-card__content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.item-card__name {
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-primary);
}

.item-card__qty {
  font-family: var(--font-title);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--accent-primary);
}

.item-card__detail {
  font-size: 0.76rem;
  color: var(--text-muted);
}

/* Note */
.note-box {
  padding: var(--space-md) var(--space-lg);
  background: rgba(255, 255, 255, 0.03);
  border-left: 3px solid var(--accent-primary);
  border-radius: var(--radius-sm);
  font-family: var(--font-body);
  font-size: 0.82rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: var(--space-xl);
  animation: fadeIn 0.4s ease 0.4s forwards;
  opacity: 0;
}

/* Weekend */
.weekend-section {
  margin-top: var(--space-xl);
  animation: fadeIn 0.4s ease 0.5s forwards;
  opacity: 0;
}

.weekend-section__title {
  font-family: var(--font-title);
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--space-lg);
}

.weekend-card {
  background: var(--gradient-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: var(--space-lg);
  margin-bottom: var(--space-md);
}

.weekend-card__day {
  font-family: var(--font-title);
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.weekend-card__sub {
  font-family: var(--font-body);
  font-size: 0.75rem;
  color: var(--text-muted);
  display: block;
  margin-bottom: var(--space-md);
}

.weekend-card__meal {
  margin-bottom: var(--space-md);
}

.weekend-card__meal-name {
  font-family: var(--font-body);
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--accent-primary);
  margin-bottom: var(--space-xs);
}

.weekend-card__meal ul {
  list-style: none;
}

.weekend-card__meal li {
  font-size: 0.82rem;
  color: var(--text-secondary);
  padding-left: var(--space-md);
  position: relative;
  margin-bottom: 4px;
}

.weekend-card__meal li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 8px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--text-muted);
}

.weekend-card__note {
  font-size: 0.78rem;
  color: var(--accent-warning);
  margin-top: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  background: var(--accent-warning-dim);
  border-radius: var(--radius-sm);
}
</style>
