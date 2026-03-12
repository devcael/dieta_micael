export const nutritionalGoals = {
  vet: '~2.300 kcal/dia',
  protein: '~180g',
  carbs: 'Moderados',
  fats: 'Moderadas/Baixas',
  hydration: '3,2L a 3,6L/dia',
}

export const weekdayMeals = [
  {
    id: 'cafe',
    name: 'Cafe da Manha',
    time: '07:00',
    items: [
      { name: 'Ovos inteiros', qty: '2 unidades', detail: 'aprox. 100g — cozidos ou mexidos' },
      { name: 'Aveia em flocos', qty: '30g', detail: 'aprox. 2 colheres de sopa' },
      { name: 'Banana', qty: '1 unidade media', detail: 'aprox. 90g' },
      { name: 'Canela em po', qty: 'A vontade', detail: 'auxilio termogenico e controle de glicemia' },
    ],
    note: 'Ajuste: pode adicionar 1 clara de ovo (30g) para mais saciedade.',
  },
  {
    id: 'almoco',
    name: 'Almoco',
    time: '12:00',
    items: [
      { name: 'Proteina', qty: '200g (cozido)', detail: 'peito de frango desfiado, grelhado ou carne bovina magra (patinho)' },
      { name: 'Arroz', qty: '100g', detail: 'branco ou integral — aprox. 3 colheres de sopa cheias' },
      { name: 'Feijao', qty: '80g', detail: 'aprox. 1 concha pequena' },
      { name: 'Vegetais', qty: 'A vontade', detail: 'repolho e cenoura ralada' },
    ],
    note: 'Tempero: suco de 1 limao e minimo de sal. Evitar molhos industrializados.',
  },
  {
    id: 'lanche',
    name: 'Lanche / Pre-Treino',
    time: '16:30 – 17:30',
    items: [
      { name: 'Opcao A', qty: '1 banana media', detail: '90g' },
      { name: 'Opcao B', qty: '100g', detail: 'mandioca ou batata-doce cozida' },
      { name: 'Bebida', qty: 'Cafe preto (200ml)', detail: 'sem acucar ou adocante' },
    ],
    note: 'Energia rapida, sem proteinas. Facilitar digestao pre-esforco.',
  },
  {
    id: 'pos-treino',
    name: 'Pos-Treino',
    time: 'Imediato',
    items: [
      { name: 'Whey Protein', qty: '1 scoop (30g)', detail: 'fornecendo ~24g de proteina' },
      { name: 'Diluente', qty: '200–300ml', detail: 'agua fria' },
    ],
    note: null,
  },
  {
    id: 'jantar',
    name: 'Jantar',
    time: '20:30 – 21:30',
    items: [
      { name: 'Proteina', qty: '200g', detail: 'frango grelhado OU omelete (3 ovos)' },
      { name: 'Vegetais', qty: 'A vontade', detail: 'mix de folhas verdes e legumes cozidos (brocolis, abobrinha, vagem)' },
    ],
    note: 'Restricao de carboidratos amilaceos. Treino exaustivo: pode adicionar 50g de arroz.',
  },
  {
    id: 'ceia',
    name: 'Ceia',
    time: 'Opcional',
    items: [
      { name: 'Opcao A', qty: '1 ovo cozido', detail: null },
      { name: 'Opcao B', qty: '1/2 dose Whey (15g)', detail: 'com agua' },
    ],
    note: 'Apenas em caso de fome persistente.',
  },
]

export const weekendMeals = {
  saturday: {
    label: 'Sabado',
    subtitle: 'Volume de treino reduzido',
    meals: [
      { name: 'Cafe da Manha', items: ['Omelete (3 ovos)', '1 fatia pao integral ou 20g aveia'] },
      { name: 'Almoco / Jantar', items: ['Mesmas quantidades dos dias uteis'] },
      { name: 'Lanche', items: ['1 porcao de fruta de epoca (maca, pera ou 2 fatias de melao)'] },
    ],
  },
  sunday: {
    label: 'Domingo',
    subtitle: 'Descanso Total',
    meals: [
      { name: 'Cafe da Manha', items: ['2 ovos + 1 banana + 20g de aveia'] },
      { name: 'Almoco', items: ['Proteina magra (200g)', 'Arroz e feijao (porcao padrao)'] },
      { name: 'Noite', items: ['Proteina + Vegetais', 'Evitar carboidratos pesados'] },
    ],
    note: 'Suspender Whey Protein caso nao realize atividade fisica.',
  },
}

export const shoppingList = {
  proteins: {
    label: 'Proteinas',
    color: 'var(--accent-warning)',
    items: [
      '2,8 kg de peito de frango ou carne magra',
      '3 duzias de ovos',
      '1 pote de Whey Protein (minimo 900g)',
    ],
  },
  carbs: {
    label: 'Carboidratos',
    color: 'var(--accent-primary)',
    items: [
      '1 kg de arroz',
      '500g de feijao',
      '500g de aveia em flocos',
      '2 kg de bananas',
      '1,5 kg de mandioca ou batata-doce',
    ],
  },
  veggies: {
    label: 'Hortifruti',
    color: 'var(--accent-info)',
    items: [
      '1 repolho medio',
      '3 cenouras grandes',
      '1 kg de tomates',
      'Cebola, alho e 1 rede de limoes',
    ],
  },
  others: {
    label: 'Outros',
    color: 'var(--accent-secondary)',
    items: [
      'Cafe em po',
      'Canela',
    ],
  },
}

export const workouts = [
  {
    id: 'treino-a',
    name: 'Treino A',
    subtitle: 'Peito, Ombro e Triceps',
    day: 'Segunda',
    exercises: [
      { name: 'Supino Inclinado (Halteres)', sets: '4x10', isNew: false },
      { name: 'Supino Reto (Maquina ou Barra)', sets: '3x10', isNew: false },
      { name: 'Cross-over (Polia)', sets: '3x12', isNew: true, note: 'Foco em "esmagar" o peito no meio' },
      { name: 'Desenvolvimento Arnold', sets: '3x10', isNew: false },
      { name: 'Elevacao Lateral', sets: '4x15', isNew: false, note: 'Series curtas, descanso de 45s' },
      { name: 'Triceps Corda', sets: '3x12', isNew: false },
      { name: 'Triceps Frances (Halter ou Polia)', sets: '3x10', isNew: true },
    ],
  },
  {
    id: 'treino-b',
    name: 'Treino B',
    subtitle: 'Pernas Completo',
    day: 'Quinta',
    exercises: [
      { name: 'Agachamento Livre', sets: '4x8 a 10', isNew: false },
      { name: 'Leg Press 45', sets: '3x12', isNew: false },
      { name: 'Stiff (Halteres ou Barra)', sets: '3x10', isNew: true, note: 'Foco em posterior e gluteo' },
      { name: 'Cadeira Extensora', sets: '3x15', isNew: false },
      { name: 'Mesa Flexora', sets: '3x12', isNew: false },
      { name: 'Panturrilha no Leg Press', sets: '4x20', isNew: true },
    ],
  },
  {
    id: 'treino-c',
    name: 'Treino C',
    subtitle: 'Costas e Biceps',
    day: 'Sexta',
    exercises: [
      { name: 'Puxada Frontal', sets: '4x10', isNew: false },
      { name: 'Remada Curvada', sets: '3x10', isNew: false },
      { name: 'Remada Baixa (Triangulo)', sets: '3x12', isNew: false },
      { name: 'Pull-over na Polia Alta', sets: '3x12', isNew: true, note: 'Foco em expandir a dorsal' },
      { name: 'Rosca Direta (Barra)', sets: '3x10', isNew: false },
      { name: 'Rosca Martelo', sets: '3x10', isNew: false },
      { name: 'Rosca Concentrada', sets: '3x12', isNew: true, note: 'Para dar o "pico" no biceps' },
    ],
  },
]

export const cardio = [
  {
    modality: 'Corda',
    when: 'Seg e Sex (Pos-treino)',
    method: 'HIIT: 30 seg pulando rapido / 30 seg descanso. Repita por 10-15 min.',
    objective: 'Queima calorica rapida e agilidade.',
  },
  {
    modality: 'Bicicleta',
    when: 'Qui e Sab (Pos-treino)',
    method: 'LISS: Ritmo moderado e constante por 20-30 min.',
    objective: 'Recuperacao ativa e queima de gordura.',
  },
]
