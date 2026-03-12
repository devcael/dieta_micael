<script setup>
import { ref } from 'vue'

const props = defineProps({
  meal: {
    type: Object,
    required: true,
  },
  index: {
    type: Number,
    default: 0,
  },
})

const isExpanded = ref(false)
</script>

<template>
  <article
    class="meal-card"
    :class="{ 'meal-card--expanded': isExpanded }"
    :style="{
      '--meal-color': meal.color,
      '--meal-color-dim': meal.colorDim,
      animationDelay: `${index * 0.1}s`,
    }"
    @click="isExpanded = !isExpanded"
  >
    <div class="meal-card__accent"></div>

    <header class="meal-card__header">
      <div class="meal-card__info">
        <h3 class="meal-card__name">{{ meal.name }}</h3>
        <span class="meal-card__time">{{ meal.time }}</span>
      </div>
      <div class="meal-card__toggle">
        <svg
          class="meal-card__chevron"
          :class="{ 'meal-card__chevron--open': isExpanded }"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
        >
          <path
            d="M5 7.5L10 12.5L15 7.5"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    </header>

    <Transition name="expand">
      <div v-if="isExpanded" class="meal-card__body">
        <ul class="meal-card__items">
          <li v-for="(item, i) in meal.items" :key="i" class="meal-card__item">
            <div class="meal-card__item-dot"></div>
            <div class="meal-card__item-content">
              <span class="meal-card__item-name">{{ item.name }}</span>
              <span class="meal-card__item-qty">{{ item.qty }}</span>
              <span v-if="item.detail" class="meal-card__item-detail">
                {{ item.detail }}
              </span>
            </div>
          </li>
        </ul>
        <div v-if="meal.note" class="meal-card__note">
          {{ meal.note }}
        </div>
      </div>
    </Transition>
  </article>
</template>

<style scoped>
.meal-card {
  position: relative;
  background: var(--gradient-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: all var(--transition-normal);
  animation: fadeInUp 0.5s ease forwards;
  opacity: 0;
}

.meal-card:hover {
  border-color: var(--meal-color, var(--border-glow));
  box-shadow: 0 0 24px color-mix(in srgb, var(--meal-color) 15%, transparent);
}

.meal-card--expanded {
  border-color: var(--meal-color, var(--border-glow));
}

.meal-card__accent {
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: var(--meal-color, var(--accent-primary));
  border-radius: 4px 0 0 4px;
  transition: width var(--transition-normal);
}

.meal-card--expanded .meal-card__accent {
  width: 4px;
  opacity: 1;
}

.meal-card__header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-lg);
}

.meal-card__icon-wrap {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--meal-color-dim, var(--accent-primary-dim));
  border-radius: var(--radius-md);
  flex-shrink: 0;
  transition: transform var(--transition-normal);
}

.meal-card:hover .meal-card__icon-wrap {
  transform: scale(1.08);
}

.meal-card__icon {
  font-size: 1.3rem;
}

.meal-card__info {
  flex: 1;
}

.meal-card__name {
  font-family: var(--font-title);
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 0.3px;
}

.meal-card__time {
  font-family: var(--font-body);
  font-size: 0.78rem;
  color: var(--text-muted);
  font-weight: 500;
}

.meal-card__toggle {
  color: var(--text-muted);
  transition: color var(--transition-fast);
}

.meal-card:hover .meal-card__toggle {
  color: var(--meal-color, var(--accent-primary));
}

.meal-card__chevron {
  transition: transform var(--transition-normal);
}

.meal-card__chevron--open {
  transform: rotate(180deg);
}

/* Expand transition */
.expand-enter-active,
.expand-leave-active {
  transition:
    max-height 0.4s ease,
    opacity 0.3s ease;
  overflow: hidden;
}

.expand-enter-from,
.expand-leave-to {
  max-height: 0;
  opacity: 0;
}

.expand-enter-to,
.expand-leave-from {
  max-height: 600px;
  opacity: 1;
}

.meal-card__body {
  padding: 0 var(--space-lg) var(--space-lg);
  border-top: 1px solid var(--border-color);
  margin-top: -1px;
  padding-top: var(--space-lg);
}

.meal-card__items {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.meal-card__item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
}

.meal-card__item-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--meal-color, var(--accent-primary));
  margin-top: 7px;
  flex-shrink: 0;
  box-shadow: 0 0 8px color-mix(in srgb, var(--meal-color) 40%, transparent);
}

.meal-card__item-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.meal-card__item-name {
  font-family: var(--font-body);
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-primary);
}

.meal-card__item-qty {
  font-family: var(--font-title);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--meal-color, var(--accent-primary));
}

.meal-card__item-detail {
  font-size: 0.76rem;
  color: var(--text-muted);
  line-height: 1.4;
}

.meal-card__note {
  margin-top: var(--space-md);
  padding: var(--space-md);
  background: rgba(255, 255, 255, 0.03);
  border-radius: var(--radius-md);
  border-left: 3px solid var(--meal-color, var(--accent-primary));
  font-size: 0.8rem;
  color: var(--text-secondary);
  line-height: 1.5;
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
}

.meal-card__note-icon {
  flex-shrink: 0;
}

@media (max-width: 480px) {
  .meal-card__header {
    padding: var(--space-md);
  }

  .meal-card__body {
    padding: 0 var(--space-md) var(--space-md);
  }

  .meal-card__icon-wrap {
    width: 40px;
    height: 40px;
  }

  .meal-card__name {
    font-size: 0.82rem;
  }
}
</style>
