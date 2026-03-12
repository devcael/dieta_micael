<script setup>
import { shoppingList } from '@/data/mealPlan'

const categories = Object.values(shoppingList)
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

    <main class="page__body container">
      <div class="pantry-header">
        <h1 class="pantry-header__title">Dispensa</h1>
        <p class="pantry-header__sub">Itens que nao podem faltar na sua compra semanal</p>
      </div>

      <div class="pantry-grid">
        <article
          v-for="(cat, i) in categories"
          :key="cat.label"
          class="category-card"
          :style="{
            '--cat-color': cat.color,
            animationDelay: `${i * 0.1}s`,
          }"
        >
          <header class="category-card__header">
            <h2 class="category-card__label">{{ cat.label }}</h2>
            <span class="category-card__count">{{ cat.items.length }}</span>
          </header>

          <ul class="category-card__items">
            <li
              v-for="(item, j) in cat.items"
              :key="j"
              class="category-card__item"
            >
              <div class="category-card__dot"></div>
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>
      </div>
    </main>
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
  color: var(--accent-warning);
}

.page__body {
  padding: var(--space-xl) var(--space-lg) var(--space-3xl);
}

.pantry-header {
  margin-bottom: var(--space-xl);
  animation: fadeInUp 0.5s ease forwards;
}

.pantry-header__title {
  font-family: var(--font-title);
  font-size: clamp(1.5rem, 5vw, 2.2rem);
  font-weight: 900;
  color: var(--text-primary);
  margin-bottom: var(--space-xs);
}

.pantry-header__sub {
  font-family: var(--font-body);
  font-size: 0.88rem;
  color: var(--text-muted);
}

.pantry-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--space-md);
}

.category-card {
  background: var(--gradient-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  transition: all var(--transition-normal);
  animation: fadeInUp 0.5s ease forwards;
  opacity: 0;
  position: relative;
  overflow: hidden;
}

.category-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: var(--cat-color, var(--accent-primary));
}

.category-card:hover {
  border-color: color-mix(in srgb, var(--cat-color) 35%, transparent);
  transform: translateY(-3px);
  box-shadow: 0 0 20px color-mix(in srgb, var(--cat-color) 12%, transparent);
}

.category-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-lg);
  padding-bottom: var(--space-md);
  border-bottom: 1px solid var(--border-color);
}

.category-card__label {
  font-family: var(--font-title);
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--text-primary);
}

.category-card__count {
  font-family: var(--font-title);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--cat-color, var(--accent-primary));
  background: color-mix(in srgb, var(--cat-color) 12%, transparent);
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.category-card__items {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.category-card__item {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  font-family: var(--font-body);
  font-size: 0.85rem;
  color: var(--text-secondary);
  transition: transform var(--transition-fast);
}

.category-card__item:hover {
  transform: translateX(4px);
}

.category-card__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--cat-color, var(--text-muted));
  flex-shrink: 0;
}

@media (max-width: 600px) {
  .pantry-grid {
    grid-template-columns: 1fr;
  }
}
</style>
