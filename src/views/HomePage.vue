<script setup>
import { weekdayMeals, workouts } from '@/data/mealPlan'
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
  <div class="home">
    <section class="hero">
      <div class="hero__orbs">
        <div class="hero__orb hero__orb--1"></div>
        <div class="hero__orb hero__orb--2"></div>
      </div>

      <div class="hero__content container">
        <span class="hero__badge">PROTOCOLO ATIVO</span>
        <h1 class="hero__title">
          Ciclo
          <span class="hero__highlight">90</span>
          /
          <span class="hero__highlight hero__highlight--alt">85</span>
        </h1>
        <p class="hero__subtitle">Plano Alimentar e Protocolo de Treinamento</p>
        <p class="hero__desc">
          Recomposicao corporal com foco na preservacao de massa magra
          e otimizacao da performance em treinamentos de forca.
        </p>

        <div class="hero__macros">
          <div v-for="m in macros" :key="m.label" class="macro-pill">
            <span class="macro-pill__value">{{ m.value }}</span>
            <span class="macro-pill__label">{{ m.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <main class="main container">
      <section class="section">
        <h2 class="section__title">Refeicoes</h2>
        <p class="section__sub">Toque para ver o cardapio do turno</p>

        <div class="btn-grid">
          <router-link
            v-for="meal in weekdayMeals"
            :key="meal.id"
            :to="`/refeicao/${meal.id}`"
            class="menu-btn"
          >
            <span class="menu-btn__name">{{ meal.name }}</span>
            <span class="menu-btn__time">{{ meal.time }}</span>
            <span class="menu-btn__arrow">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M6.75 4.5L11.25 9L6.75 13.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
          </router-link>
        </div>
      </section>

      <section class="section">
        <h2 class="section__title">Treinos</h2>
        <p class="section__sub">Ficha tecnica de musculacao v2.0</p>

        <div class="btn-grid">
          <router-link
            v-for="w in workouts"
            :key="w.id"
            :to="`/treino/${w.id}`"
            class="menu-btn menu-btn--workout"
          >
            <span class="menu-btn__name">{{ w.name }}</span>
            <span class="menu-btn__time">{{ w.subtitle }} — {{ w.day }}</span>
            <span class="menu-btn__arrow">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M6.75 4.5L11.25 9L6.75 13.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
          </router-link>
        </div>
      </section>

      <section class="section">
        <router-link to="/dispensa" class="dispensa-btn">
          <div class="dispensa-btn__content">
            <span class="dispensa-btn__title">Dispensa</span>
            <span class="dispensa-btn__sub">Lista de compras semanal</span>
          </div>
          <span class="dispensa-btn__arrow">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
        </router-link>
      </section>
    </main>

    <footer class="footer container">
      <p class="footer__text">Ciclo 90/85</p>
      <p class="footer__sub">Foco. Disciplina. Resultado.</p>
    </footer>
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  padding: var(--space-3xl) 0 var(--space-2xl);
  overflow: hidden;
  background: var(--gradient-hero);
  min-height: 60vh;
  display: flex;
  align-items: center;
}

.hero__orbs {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.hero__orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
}

.hero__orb--1 {
  width: 350px;
  height: 350px;
  background: var(--accent-primary);
  top: -10%;
  right: -5%;
  opacity: 0.1;
}

.hero__orb--2 {
  width: 250px;
  height: 250px;
  background: var(--accent-secondary);
  bottom: -10%;
  left: -5%;
  opacity: 0.08;
}

.hero__content {
  position: relative;
  z-index: 1;
  text-align: center;
  animation: fadeInUp 0.7s ease forwards;
}

.hero__badge {
  display: inline-block;
  font-family: var(--font-title);
  font-size: 0.65rem;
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

.hero__highlight {
  background: var(--gradient-accent);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero__highlight--alt {
  background: var(--gradient-warm);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero__subtitle {
  font-family: var(--font-body);
  font-size: clamp(0.95rem, 2.5vw, 1.2rem);
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: var(--space-sm);
}

.hero__desc {
  font-family: var(--font-body);
  font-size: 0.9rem;
  color: var(--text-muted);
  max-width: 520px;
  margin: 0 auto var(--space-2xl);
  line-height: 1.7;
}

.hero__macros {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-sm);
}

.macro-pill {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  background: var(--gradient-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: var(--space-sm) var(--space-md);
  min-width: 110px;
  transition: all var(--transition-normal);
}

.macro-pill:hover {
  border-color: var(--border-glow);
  transform: translateY(-3px);
  box-shadow: var(--shadow-glow);
}

.macro-pill__value {
  font-family: var(--font-title);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--text-primary);
}

.macro-pill__label {
  font-family: var(--font-body);
  font-size: 0.65rem;
  font-weight: 500;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* Main content */
.main {
  padding: var(--space-2xl) var(--space-lg) var(--space-3xl);
}

.section {
  margin-bottom: var(--space-2xl);
}

.section__title {
  font-family: var(--font-title);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--space-xs);
}

.section__sub {
  font-family: var(--font-body);
  font-size: 0.82rem;
  color: var(--text-muted);
  margin-bottom: var(--space-lg);
}

.btn-grid {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

/* Menu button */
.menu-btn {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  background: var(--gradient-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  text-decoration: none;
  color: var(--text-primary);
  transition: all var(--transition-normal);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  animation: fadeInUp 0.4s ease forwards;
  opacity: 0;
}

.menu-btn:nth-child(1) { animation-delay: 0.05s; }
.menu-btn:nth-child(2) { animation-delay: 0.1s; }
.menu-btn:nth-child(3) { animation-delay: 0.15s; }
.menu-btn:nth-child(4) { animation-delay: 0.2s; }
.menu-btn:nth-child(5) { animation-delay: 0.25s; }
.menu-btn:nth-child(6) { animation-delay: 0.3s; }

.menu-btn::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  width: 3px;
  height: 100%;
  background: var(--accent-primary);
  opacity: 0;
  transition: opacity var(--transition-normal);
}

.menu-btn:hover {
  border-color: var(--border-glow);
  transform: translateX(4px);
  box-shadow: var(--shadow-glow);
}

.menu-btn:hover::before {
  opacity: 1;
}

.menu-btn--workout::before {
  background: var(--accent-secondary);
}

.menu-btn--workout:hover {
  border-color: rgba(124, 92, 252, 0.3);
  box-shadow: 0 0 20px rgba(124, 92, 252, 0.15);
}

.menu-btn__name {
  font-family: var(--font-title);
  font-size: 0.85rem;
  font-weight: 700;
  flex: 1;
}

.menu-btn__time {
  font-family: var(--font-body);
  font-size: 0.75rem;
  color: var(--text-muted);
  font-weight: 500;
}

.menu-btn__arrow {
  color: var(--text-muted);
  transition: all var(--transition-normal);
  display: flex;
}

.menu-btn:hover .menu-btn__arrow {
  color: var(--accent-primary);
  transform: translateX(3px);
}

.menu-btn--workout:hover .menu-btn__arrow {
  color: var(--accent-secondary);
}

/* Dispensa button */
.dispensa-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-lg) var(--space-xl);
  background: var(--gradient-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  text-decoration: none;
  color: var(--text-primary);
  transition: all var(--transition-normal);
  animation: fadeInUp 0.5s ease 0.35s forwards;
  opacity: 0;
}

.dispensa-btn:hover {
  border-color: var(--accent-warning);
  transform: translateX(4px);
  box-shadow: 0 0 20px rgba(255, 107, 53, 0.15);
}

.dispensa-btn__content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dispensa-btn__title {
  font-family: var(--font-title);
  font-size: 1rem;
  font-weight: 700;
}

.dispensa-btn__sub {
  font-family: var(--font-body);
  font-size: 0.78rem;
  color: var(--text-muted);
}

.dispensa-btn__arrow {
  color: var(--text-muted);
  transition: all var(--transition-normal);
  display: flex;
}

.dispensa-btn:hover .dispensa-btn__arrow {
  color: var(--accent-warning);
  transform: translateX(3px);
}

/* Footer */
.footer {
  padding: var(--space-2xl) 0;
  border-top: 1px solid var(--border-color);
  text-align: center;
}

.footer__text {
  font-family: var(--font-title);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-secondary);
  letter-spacing: 1px;
}

.footer__sub {
  font-family: var(--font-body);
  font-size: 0.7rem;
  color: var(--text-muted);
  margin-top: var(--space-xs);
  letter-spacing: 2px;
  text-transform: uppercase;
}

@media (max-width: 500px) {
  .hero {
    min-height: auto;
    padding: var(--space-2xl) 0;
  }

  .macro-pill {
    min-width: 90px;
    padding: var(--space-xs) var(--space-sm);
  }
}
</style>
