<script setup>
import { shoppingList } from '@/data/mealPlan'

const categories = Object.values(shoppingList)
</script>

<template>
  <section class="pantry">
    <header class="pantry__header">
      <h2 class="pantry__title">Lista de Compras Semanal</h2>
      <p class="pantry__subtitle">Itens que não podem faltar na sua dispensa</p>
    </header>

    <div class="pantry__grid">
      <article
        v-for="(cat, i) in categories"
        :key="cat.label"
        class="pantry__card"
        :style="{
          '--cat-color': cat.color,
          animationDelay: `${i * 0.12}s`,
        }"
      >
        <header class="pantry__card-header">
          <h3 class="pantry__card-label">{{ cat.label }}</h3>
          <span class="pantry__card-count">{{ cat.items.length }} itens</span>
        </header>

        <ul class="pantry__items">
          <li v-for="(item, j) in cat.items" :key="j" class="pantry__item">
            <div class="pantry__item-check">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect
                  x="0.5"
                  y="0.5"
                  width="13"
                  height="13"
                  rx="3"
                  stroke="currentColor"
                  stroke-width="1"
                />
              </svg>
            </div>
            <span class="pantry__item-text">{{ item }}</span>
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>

<style scoped>
.pantry {
  animation: fadeIn 0.4s ease forwards;
}

.pantry__header {
  margin-bottom: var(--space-xl);
}

.pantry__title {
  font-family: var(--font-title);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-xs);
}

.pantry__title-icon {
  font-size: 1.3rem;
}

.pantry__subtitle {
  font-family: var(--font-body);
  font-size: 0.88rem;
  color: var(--text-muted);
}

.pantry__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--space-md);
}

.pantry__card {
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

.pantry__card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: var(--cat-color, var(--accent-primary));
}

.pantry__card:hover {
  border-color: color-mix(in srgb, var(--cat-color) 40%, transparent);
  transform: translateY(-3px);
  box-shadow: 0 0 24px color-mix(in srgb, var(--cat-color) 15%, transparent);
}

.pantry__card-header {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
  padding-bottom: var(--space-md);
  border-bottom: 1px solid var(--border-color);
}

.pantry__card-icon {
  font-size: 1.5rem;
}

.pantry__card-label {
  font-family: var(--font-title);
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--text-primary);
  flex: 1;
}

.pantry__card-count {
  font-family: var(--font-body);
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--cat-color, var(--accent-primary));
  background: color-mix(in srgb, var(--cat-color) 12%, transparent);
  padding: 2px var(--space-sm);
  border-radius: var(--radius-full);
}

.pantry__items {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.pantry__item {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.pantry__item:hover {
  transform: translateX(4px);
}

.pantry__item-check {
  color: var(--cat-color, var(--text-muted));
  flex-shrink: 0;
  opacity: 0.6;
  transition: opacity var(--transition-fast);
}

.pantry__item:hover .pantry__item-check {
  opacity: 1;
}

.pantry__item-text {
  font-family: var(--font-body);
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.4;
}

@media (max-width: 600px) {
  .pantry__grid {
    grid-template-columns: 1fr;
  }
}
</style>
