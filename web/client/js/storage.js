const DATA_KEY = 'cookshare_data';
const CURRENT_USER_KEY = 'cookshare_current_user';
const DEFAULT_RECIPE_IMAGE = 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80';

const DEFAULT_RECIPES = [
  {
    id: 1,
    title: 'Brik a l oeuf',
    author_name: 'Amina Jaziri',
    image_url:
      'https://images.unsplash.com/photo-1517244683847-7456b63c5969?auto=format&fit=crop&w=1200&q=80',
    ingredients: 'Feuilles de malsouka, oeufs, thon, persil, capres, huile',
    steps: 'Garnir la feuille, ajouter l oeuf, plier puis frire rapidement.',
    prep_time: 15,
    difficulty: 'Facile',
    category: 'Entree'
  },
  {
    id: 2,
    title: 'Couscous au poisson',
    author_name: 'Youssef Ben Ali',
    image_url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a3?auto=format&fit=crop&w=1200&q=80',
    ingredients: 'Semoule, poisson, harissa, legumes, pois chiches, huile d olive',
    steps: 'Cuire la sauce, preparer le poisson puis servir avec la semoule vapeur.',
    prep_time: 75,
    difficulty: 'Moyen',
    category: 'Plat'
  },
  {
    id: 3,
    title: 'Makroudh au miel',
    author_name: 'Sarra Trabelsi',
    image_url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80',
    ingredients: 'Semoule, dattes, miel, huile, eau de fleur d oranger',
    steps: 'Former les losanges, cuire puis tremper dans le miel chaud.',
    prep_time: 60,
    difficulty: 'Facile',
    category: 'Dessert'
  },
  {
    id: 4,
    title: 'Ojja merguez',
    author_name: 'Khalil Ben Salah',
    image_url: 'https://images.unsplash.com/photo-1600698247684-5b676d3c2fa3?auto=format&fit=crop&w=1200&q=80',
    ingredients: 'Tomates, merguez, oeufs, poivrons, harissa',
    steps: 'Faire revenir les merguez, ajouter la sauce tomate puis les oeufs.',
    prep_time: 30,
    difficulty: 'Facile',
    category: 'Plat'
  },
  {
    id: 5,
    title: 'Lablabi',
    author_name: 'Amira Bouzid',
    image_url: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80',
    ingredients: 'Pois chiches, ail, cumin, harissa, pain rassis, huile d olive',
    steps: 'Préparer le bouillon, servir sur le pain et ajouter un oeuf si desire.',
    prep_time: 25,
    difficulty: 'Facile',
    category: 'Entree'
  },
  {
    id: 6,
    title: 'Slata Mechouia',
    author_name: 'Meriem Hamdi',
    image_url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    ingredients: 'Poivrons, tomates, ail, thon, oeufs, huile d olive',
    steps: 'Griller les legumes, ecraser, assaisonner puis garnir de thon et oeufs.',
    prep_time: 30,
    difficulty: 'Facile',
    category: 'Entree'
  },
  {
    id: 7,
    title: 'Kamounia',
    author_name: 'Ahmed Ben Ali',
    image_url: 'assets/images/kamounia.svg',
    ingredients: 'Viande de boeuf, cumin, ail, piment, huile, persil',
    steps: 'Faire revenir la viande, ajouter les epices puis mijoter jusqu a cuisson tendre.',
    prep_time: 55,
    difficulty: 'Moyen',
    category: 'Plat'
  },
  {
    id: 8,
    title: 'Chorba Frik',
    author_name: 'Nour Bouzid',
    image_url: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80',
    ingredients: 'Frik, agneau, tomate, pois chiches, coriandre, epices',
    steps: 'Cuire la viande dans la sauce tomate, ajouter le frik et laisser mijoter.',
    prep_time: 50,
    difficulty: 'Moyen',
    category: 'Plat'
  },
  {
    id: 9,
    title: 'Bambalouni',
    author_name: 'Sarra Trabelsi',
    image_url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=80',
    ingredients: 'Farine, levure, sucre, eau tiede, huile de friture',
    steps: 'Petrir la pate, laisser lever, former des anneaux puis frire et sucrer.',
    prep_time: 40,
    difficulty: 'Facile',
    category: 'Dessert'
  },
  {
    id: 10,
    title: 'Mloukhia tunisienne',
    author_name: 'Amina Jaziri',
    image_url: 'assets/images/mloukhia.svg',
    ingredients: 'Poudre de mloukhia, boeuf, ail, laurier, huile d olive',
    steps: 'Delayer la poudre, cuire longtemps a feu doux avec la viande et les epices.',
    prep_time: 180,
    difficulty: 'Difficile',
    category: 'Plat'
  }
];

function nowIso() {
  return new Date().toISOString();
}

function getMonthKey(value = new Date()) {
  const date = value instanceof Date ? value : new Date(value);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

function getMonthKeyFromRecord(record) {
  if (record && typeof record.month_key === 'string' && record.month_key) {
    return record.month_key;
  }

  if (record && record.created_at) {
    return getMonthKey(record.created_at);
  }

  return getMonthKey();
}

function getSingleCompetitionSeed() {
  return {
    id: 1,
    title: 'Grand Defi EL Koujina',
    description: 'Une seule competition officielle: ajoute ta recette, soumets-la et tente de gagner.',
    start_date: '2026-01-01',
    end_date: '2026-12-31',
    created_at: nowIso()
  };
}

function computeCompetitionStatus(comp, today = new Date()) {
  const start = new Date(comp.start_date);
  const end = new Date(comp.end_date);

  if (today >= start && today <= end) {
    return 'Active';
  }

  if (today > end) {
    return 'Terminee';
  }

  return 'A venir';
}

function getInitialData() {
  return {
    nextIds: {
      user: 7,
      recipe: 17,
      comment: 1,
      competition: 2,
      entry: 1,
      vote: 1,
      rating: 1
    },
    users: [
      {
        id: 1,
        name: 'Ahmed Ben Ali',
        email: 'demo@elkoujina.local',
        password: 'demo123',
        bio: 'Compte de demonstration.',
        photo_url: '',
        created_at: nowIso()
      },
      {
        id: 2,
        name: 'Meriem Hamdi',
        email: 'nina@elkoujina.local',
        password: 'nina123',
        bio: 'J aime les desserts rapides.',
        photo_url: '',
        created_at: nowIso()
      },
      {
        id: 3,
        name: 'Amina Jaziri',
        email: 'amina@elkoujina.local',
        password: 'amina123',
        bio: 'Passionnee de cuisine tunisienne traditionnelle.',
        photo_url: '',
        created_at: nowIso()
      },
      {
        id: 4,
        name: 'Youssef Ben Ali',
        email: 'youssef@elkoujina.local',
        password: 'youssef123',
        bio: 'J aime preparer les plats du terroir.',
        photo_url: '',
        created_at: nowIso()
      },
      {
        id: 5,
        name: 'Sarra Trabelsi',
        email: 'sarra@elkoujina.local',
        password: 'sarra123',
        bio: 'Recettes tunisiennes simples et gourmandes.',
        photo_url: '',
        created_at: nowIso()
      },
      {
        id: 6,
        name: 'Nour Bouzid',
        email: 'nour@elkoujina.local',
        password: 'nour123',
        bio: 'Fan de cuisine maison et de saveurs epicees.',
        photo_url: '',
        created_at: nowIso()
      }
    ],
    recipes: [
      {
        id: 1,
        user_id: 1,
        title: 'Tajine Poulet Citron',
        author_name: 'Chef Demo',
        image_url:
          'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=80',
        ingredients: 'Poulet, citron confit, olives, oignon, epices',
        steps: 'Faire revenir, ajouter epices et eau, cuire a feu doux.',
        prep_time: 60,
        difficulty: 'Moyen',
        category: 'Plat',
        created_at: nowIso()
      },
      {
        id: 2,
        user_id: 2,
        title: 'Assida Zgougou',
        author_name: 'Meriem Hamdi',
        image_url:
          'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
        ingredients: 'Graines de pin d Alep, farine, sucre, lait, eau de fleur d oranger',
        steps: 'Cuire la creme, verser dans des bols puis decorer de fruits secs.',
        prep_time: 45,
        difficulty: 'Facile',
        category: 'Dessert',
        created_at: nowIso()
      },
      {
        id: 3,
        user_id: 3,
        title: 'Brik a l oeuf',
        author_name: 'Amina Jaziri',
        image_url:
          'https://images.unsplash.com/photo-1517244683847-7456b63c5969?auto=format&fit=crop&w=1200&q=80',
        ingredients: 'Feuilles de malsouka, oeuf, thon, persil, capres',
        steps: 'Garnir la feuille, plier, frire rapidement puis servir chaud.',
        prep_time: 20,
        difficulty: 'Moyen',
        category: 'Entree',
        created_at: nowIso()
      },
      {
        id: 4,
        user_id: 4,
        title: 'Couscous au poisson',
        author_name: 'Youssef Ben Ali',
        image_url:
          'https://images.unsplash.com/photo-1464219222984-216ebffaaf85?auto=format&fit=crop&w=1200&q=80',
        ingredients: 'Semoule, poisson, harissa, legumes, pois chiches',
        steps: 'Cuire la sauce, le poisson et servir avec la semoule vapeur.',
        prep_time: 75,
        difficulty: 'Difficile',
        category: 'Plat',
        created_at: nowIso()
      },
      {
        id: 5,
        user_id: 5,
        title: 'Ojja merguez',
        author_name: 'Sarra Trabelsi',
        image_url:
          'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=1200&q=80',
        ingredients: 'Tomates, merguez, oeufs, poivrons, harissa',
        steps: 'Faire revenir les merguez, ajouter la sauce tomate puis les oeufs.',
        prep_time: 30,
        difficulty: 'Facile',
        category: 'Plat',
        created_at: nowIso()
      },
      {
        id: 6,
        user_id: 6,
        title: 'Lablabi',
        author_name: 'Nour Bouzid',
        image_url:
          'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=80',
        ingredients: 'Pois chiches, ail, cumin, harissa, pain rassis, huile d olive',
        steps: 'Préparer le bouillon, servir sur le pain et ajouter oeuf si desire.',
        prep_time: 25,
        difficulty: 'Facile',
        category: 'Entree',
        created_at: nowIso()
      },
      {
        id: 7,
        user_id: 3,
        title: 'Makroudh au miel',
        author_name: 'Amina Jaziri',
        image_url:
          'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=1200&q=80',
        ingredients: 'Semoule, dattes, miel, huile, eau de fleur d oranger',
        steps: 'Former les losanges, cuire puis tremper dans le miel chaud.',
        prep_time: 60,
        difficulty: 'Moyen',
        category: 'Dessert',
        created_at: nowIso()
      },
      {
        id: 8,
        user_id: 2,
        title: 'Slata Mechouia',
        author_name: 'Meriem Hamdi',
        image_url:
          'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80',
        ingredients: 'Poivrons, tomates, ail, thon, oeufs, huile d olive',
        steps: 'Griller les legumes, ecraser, assaisonner puis garnir de thon et oeufs.',
        prep_time: 30,
        difficulty: 'Facile',
        category: 'Entree',
        created_at: nowIso()
      },
      {
        id: 9,
        user_id: 1,
        title: 'Kamounia',
        author_name: 'Ahmed Ben Ali',
        image_url:
          'https://images.unsplash.com/photo-1514516430037-82f85c3b045c?auto=format&fit=crop&w=1200&q=80',
        ingredients: 'Viande de boeuf, cumin, ail, piment, huile, persil',
        steps: 'Faire revenir la viande, ajouter les epices puis mijoter jusqu a cuisson tendre.',
        prep_time: 55,
        difficulty: 'Moyen',
        category: 'Plat',
        created_at: nowIso()
      },
      {
        id: 10,
        user_id: 6,
        title: 'Chorba Frik',
        author_name: 'Nour Bouzid',
        image_url:
          'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80',
        ingredients: 'Frik, agneau, tomate, pois chiches, coriandre, epices',
        steps: 'Cuire la viande dans la sauce tomate, ajouter le frik et laisser mijoter.',
        prep_time: 50,
        difficulty: 'Moyen',
        category: 'Plat',
        created_at: nowIso()
      },
      {
        id: 11,
        user_id: 5,
        title: 'Bambalouni',
        author_name: 'Sarra Trabelsi',
        image_url:
          'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80',
        ingredients: 'Farine, levure, sucre, eau tiede, huile de friture',
        steps: 'Petrir la pate, laisser lever, former des anneaux puis frire et sucrer.',
        prep_time: 40,
        difficulty: 'Facile',
        category: 'Dessert',
        created_at: nowIso()
      }
    ],
    comments: [],
    likes: [],
    ratings: [],
    competitions: [getSingleCompetitionSeed()],
    entries: [],
    votes: []
  };
}

function initStorage() {
  const raw = localStorage.getItem(DATA_KEY);
  if (!raw) {
    localStorage.setItem(DATA_KEY, JSON.stringify(getInitialData()));
    return;
  }

  const data = JSON.parse(raw);
  let updated = false;

  if (!data.nextIds) {
    data.nextIds = getInitialData().nextIds;
    updated = true;
  }

  if (typeof data.nextIds.recipe !== 'number') {
    const maxRecipeId = (data.recipes || []).reduce((max, recipe) => Math.max(max, recipe.id || 0), 0);
    data.nextIds.recipe = maxRecipeId + 1;
    updated = true;
  }

  if (typeof data.nextIds.rating !== 'number') {
    data.nextIds.rating = 1;
    updated = true;
  }

  if (!Array.isArray(data.ratings)) {
    data.ratings = [];
    updated = true;
  }

  if (!Array.isArray(data.entries)) {
    data.entries = [];
    updated = true;
  }

  data.entries.forEach((entry) => {
    if (!entry.month_key) {
      entry.month_key = getMonthKeyFromRecord(entry);
      updated = true;
    }
  });

  if (!Array.isArray(data.votes)) {
    data.votes = [];
    updated = true;
  }

  data.votes.forEach((vote) => {
    if (!vote.month_key) {
      vote.month_key = getMonthKeyFromRecord(vote);
      updated = true;
    }
  });

  if (!Array.isArray(data.competitions) || data.competitions.length === 0) {
    data.competitions = [getSingleCompetitionSeed()];
    updated = true;
  } else if (data.competitions.length > 1) {
    const preferred = data.competitions.find((comp) => !comp.type) || data.competitions[0];
    const single = {
      id: preferred.id || 1,
      title: preferred.title || 'Grand Defi CookShare',
      description:
        preferred.description ||
        'Une seule competition officielle: ajoute ta recette, soumets-la et tente de gagner.',
      start_date: preferred.start_date || '2026-01-01',
      end_date: preferred.end_date || '2026-12-31',
      created_at: preferred.created_at || nowIso()
    };

    data.competitions = [single];
    data.entries = data.entries.filter((entry) => entry.competition_id === single.id);
    data.votes = data.votes.filter((vote) => vote.competition_id === single.id);
    updated = true;
  }

  const tunisianSeedRecipes = [
    {
      user_id: 2,
      title: 'Slata Mechouia',
      image_url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
      ingredients: 'Poivrons, tomates, ail, thon, oeufs, huile d olive',
      steps: 'Griller les legumes, ecraser, assaisonner puis garnir de thon et oeufs.',
      prep_time: 30,
      difficulty: 'Facile',
      category: 'Entree'
    },
    {
      user_id: 1,
      title: 'Kamounia',
      image_url: 'assets/images/kamounia.svg',
      ingredients: 'Viande de boeuf, cumin, ail, piment, huile, persil',
      steps: 'Faire revenir la viande, ajouter les epices puis mijoter jusqu a cuisson tendre.',
      prep_time: 55,
      difficulty: 'Moyen',
      category: 'Plat'
    },
    {
      user_id: 6,
      title: 'Chorba Frik',
      image_url: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80',
      ingredients: 'Frik, agneau, tomate, pois chiches, coriandre, epices',
      steps: 'Cuire la viande dans la sauce tomate, ajouter le frik et laisser mijoter.',
      prep_time: 50,
      difficulty: 'Moyen',
      category: 'Plat'
    },
    {
      user_id: 5,
      title: 'Bambalouni',
      image_url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=80',
      ingredients: 'Farine, levure, sucre, eau tiede, huile de friture',
      steps: 'Petrir la pate, laisser lever, former des anneaux puis frire et sucrer.',
      prep_time: 40,
      difficulty: 'Facile',
      category: 'Dessert'
    },
    {
      user_id: 3,
      title: 'Chakchouka',
      image_url: 'https://images.unsplash.com/photo-1600698247684-5b676d3c2fa3?auto=format&fit=crop&w=1200&q=80',
      ingredients: 'Tomates, poivrons, oignons, ail, oeufs, huile, harissa, cumin',
      steps:
        'Faire revenir les oignons et poivrons, ajouter tomates et epices, mijoter puis casser les oeufs et cuire a point.',
      prep_time: 30,
      difficulty: 'Facile',
      category: 'Plat'
    },
    {
      user_id: 1,
      title: "Kebda m'chermla",
      image_url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
      ingredients: 'Foie de boeuf ou de veau, ail, persil, harissa, huile, citron',
      steps: 'Saisir le foie tranche, ajouter ail, persil et harissa, deguster avec du pain frais.',
      prep_time: 25,
      difficulty: 'Facile',
      category: 'Plat'
    },
    {
      user_id: 4,
      title: 'Couscous au poulet',
      image_url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a3?auto=format&fit=crop&w=1200&q=80',
      ingredients: 'Semoule, poulet, navets, carottes, courgettes, pois chiches, epices',
      steps: 'Cuire le poulet et les legumes dans un bouillon epice, servir sur la semoule vapeur.',
      prep_time: 90,
      difficulty: 'Moyen',
      category: 'Plat'
    },
    {
      user_id: 5,
      title: 'Tagine malsouka',
      image_url: 'https://images.unsplash.com/photo-1517244683847-7456b63c5969?auto=format&fit=crop&w=1200&q=80',
      ingredients: 'Feuilles de malsouka, pommes de terre, viande hachee, oeufs, fromage, epices',
      steps: 'Alterner couches de malsouka et garniture jusqu a cuisson, couper en parts et servir chaud.',
      prep_time: 70,
      difficulty: 'Moyen',
      category: 'Plat'
    },
    {
      user_id: 6,
      title: 'Poisson à la chermoula',
      image_url: 'https://images.unsplash.com/photo-1547496502-affa22d38842?auto=format&fit=crop&w=1200&q=80',
      ingredients: 'Poisson entier ou filets, coriandre, persil, cumin, paprika, ail, citron, huile',
      steps: 'Mariner le poisson dans la chermoula, griller ou cuire au four jusqu a tendreté.',
      prep_time: 35,
      difficulty: 'Facile',
      category: 'Plat'
    }
  ];

  const existingTitles = new Set((data.recipes || []).map((recipe) => recipe.title.toLowerCase()));
  tunisianSeedRecipes.forEach((recipe) => {
    if (existingTitles.has(recipe.title.toLowerCase())) {
      return;
    }

    data.recipes.push({
      id: nextId(data, 'recipe'),
      user_id: recipe.user_id,
      title: recipe.title,
      image_url: recipe.image_url,
      ingredients: recipe.ingredients,
      steps: recipe.steps,
      prep_time: recipe.prep_time,
      difficulty: recipe.difficulty,
      category: recipe.category,
      created_at: nowIso()
    });

    updated = true;
  });

  const imageFixes = {
    'Brik a l oeuf': 'https://images.unsplash.com/photo-1517244683847-7456b63c5969?auto=format&fit=crop&w=1200&q=80',
    'Couscous au poisson': 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a3?auto=format&fit=crop&w=1200&q=80',
    'Makroudh au miel': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80',
    'Ojja merguez': 'https://images.unsplash.com/photo-1600698247684-5b676d3c2fa3?auto=format&fit=crop&w=1200&q=80',
    'Lablabi': 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80',
    'Slata Mechouia': 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    'Kamounia': 'assets/images/kamounia.svg',
    'Chorba Frik': 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80',
    'Bambalouni': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=80',
    'Mloukhia tunisienne': 'assets/images/mloukhia.svg'
  };

  data.recipes.forEach((recipe) => {
    const fixedImage = imageFixes[recipe.title];
    if (fixedImage && recipe.image_url !== fixedImage) {
      recipe.image_url = fixedImage;
      updated = true;
    }

    if (!recipe.image_url) {
      recipe.image_url = DEFAULT_RECIPE_IMAGE;
      updated = true;
    }
  });

  if (updated) {
    localStorage.setItem(DATA_KEY, JSON.stringify(data));
  }
}

function getData() {
  initStorage();
  return JSON.parse(localStorage.getItem(DATA_KEY));
}

function saveData(data) {
  localStorage.setItem(DATA_KEY, JSON.stringify(data));
}

function nextId(data, bucket) {
  const value = data.nextIds[bucket];
  data.nextIds[bucket] += 1;
  return value;
}

function getCurrentUser() {
  const raw = localStorage.getItem(CURRENT_USER_KEY);
  if (!raw) {
    return null;
  }

  const userId = Number(raw);
  const data = getData();
  return data.users.find((user) => user.id === userId) || null;
}

function setCurrentUser(userId) {
  localStorage.setItem(CURRENT_USER_KEY, String(userId));
}

function clearCurrentUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

function registerUser(payload) {
  const data = getData();
  const email = payload.email.trim().toLowerCase();

  if (data.users.some((user) => user.email.toLowerCase() === email)) {
    throw new Error('Un compte existe deja avec cet email.');
  }

  const user = {
    id: nextId(data, 'user'),
    name: payload.name.trim(),
    email,
    password: payload.password,
    bio: '',
    photo_url: '',
    created_at: nowIso()
  };

  data.users.push(user);
  saveData(data);
  return user;
}

function loginUser(email, password) {
  const data = getData();
  const user = data.users.find(
    (candidate) => candidate.email.toLowerCase() === email.trim().toLowerCase() && candidate.password === password
  );

  if (!user) {
    throw new Error('Email ou mot de passe invalide.');
  }

  setCurrentUser(user.id);
  return user;
}

function updateProfile(payload) {
  const data = getData();
  const currentUser = getCurrentUser();

  if (!currentUser) {
    throw new Error('Tu dois etre connecte.');
  }

  const user = data.users.find((candidate) => candidate.id === currentUser.id);
  user.name = payload.name.trim();
  user.bio = payload.bio.trim();
  user.photo_url = payload.photo_url.trim();

  saveData(data);
  return user;
}

function enrichRecipe(recipe, data) {
  const currentUser = getCurrentUser();
  const author = data.users.find((user) => user.id === recipe.user_id);
  const likeCount = data.likes.filter((like) => like.recipe_id === recipe.id).length;
  const commentCount = data.comments.filter((comment) => comment.recipe_id === recipe.id).length;
  const ratings = data.ratings.filter((rating) => rating.recipe_id === recipe.id);
  const ratingCount = ratings.length;
  const ratingAverage = ratingCount ? ratings.reduce((sum, rating) => sum + rating.stars, 0) / ratingCount : 0;
  const myRating = currentUser ? ratings.find((rating) => rating.user_id === currentUser.id)?.stars || 0 : 0;

  return {
    ...recipe,
    author_name: author ? author.name : 'Utilisateur inconnu',
    like_count: likeCount,
    comment_count: commentCount,
    rating_count: ratingCount,
    rating_average: ratingAverage,
    current_user_rating: myRating
  };
}

function listCommunityRecipes(filters = {}) {
  const data = getData();
  let recipes = [...data.recipes];

  if (filters.category) {
    recipes = recipes.filter((recipe) => recipe.category === filters.category);
  }

  if (filters.difficulty) {
    recipes = recipes.filter((recipe) => recipe.difficulty === filters.difficulty);
  }

  recipes.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  return recipes.map((recipe) => enrichRecipe(recipe, data));
}

function listDefaultRecipes() {
  return DEFAULT_RECIPES;
}

function getRecipeById(recipeId) {
  const data = getData();
  const recipe = data.recipes.find((candidate) => candidate.id === recipeId);
  return recipe ? enrichRecipe(recipe, data) : null;
}

function createRecipe(payload) {
  const data = getData();
  const user = getCurrentUser();

  if (!user) {
    throw new Error('Tu dois etre connecte.');
  }

  const recipe = {
    id: nextId(data, 'recipe'),
    user_id: user.id,
    title: payload.title.trim(),
    image_url: payload.image_url.trim() || DEFAULT_RECIPE_IMAGE,
    ingredients: payload.ingredients.trim(),
    steps: payload.steps.trim(),
    prep_time: Number(payload.prep_time),
    difficulty: payload.difficulty,
    category: payload.category,
    created_at: nowIso()
  };

  data.recipes.push(recipe);
  saveData(data);
  return recipe;
}

function updateRecipe(recipeId, payload) {
  const data = getData();
  const user = getCurrentUser();
  const recipe = data.recipes.find((candidate) => candidate.id === recipeId);

  if (!recipe) {
    throw new Error('Recette introuvable.');
  }

  if (!user || recipe.user_id !== user.id) {
    throw new Error('Modification non autorisee.');
  }

  recipe.title = payload.title.trim();
  recipe.image_url = payload.image_url.trim() || DEFAULT_RECIPE_IMAGE;
  recipe.ingredients = payload.ingredients.trim();
  recipe.steps = payload.steps.trim();
  recipe.prep_time = Number(payload.prep_time);
  recipe.difficulty = payload.difficulty;
  recipe.category = payload.category;

  saveData(data);
  return recipe;
}

function removeRecipeById(recipeId) {
  const data = getData();
  const user = getCurrentUser();
  const recipe = data.recipes.find((candidate) => candidate.id === recipeId);

  if (!recipe) {
    throw new Error('Recette introuvable.');
  }

  if (!user || recipe.user_id !== user.id) {
    throw new Error('Suppression non autorisee.');
  }

  data.recipes = data.recipes.filter((candidate) => candidate.id !== recipeId);
  data.comments = data.comments.filter((comment) => comment.recipe_id !== recipeId);
  data.likes = data.likes.filter((like) => like.recipe_id !== recipeId);
  data.ratings = data.ratings.filter((rating) => rating.recipe_id !== recipeId);
  data.entries = data.entries.filter((entry) => entry.recipe_id !== recipeId);
  data.votes = data.votes.filter((vote) => vote.recipe_id !== recipeId);

  saveData(data);
}

function getCommentsByRecipe(recipeId) {
  const data = getData();

  return data.comments
    .filter((comment) => comment.recipe_id === recipeId)
    .sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
    .map((comment) => {
      const author = data.users.find((user) => user.id === comment.user_id);
      return {
        ...comment,
        author_name: author ? author.name : 'Utilisateur inconnu'
      };
    });
}

function addComment(recipeId, content) {
  const data = getData();
  const user = getCurrentUser();

  if (!user) {
    throw new Error('Tu dois etre connecte.');
  }

  const recipe = data.recipes.find((candidate) => candidate.id === recipeId);
  if (!recipe) {
    throw new Error('Recette introuvable.');
  }

  const comment = {
    id: nextId(data, 'comment'),
    recipe_id: recipeId,
    user_id: user.id,
    content: content.trim(),
    created_at: nowIso()
  };

  data.comments.push(comment);
  saveData(data);
  return comment;
}

function toggleRecipeLike(recipeId) {
  const data = getData();
  const user = getCurrentUser();

  if (!user) {
    throw new Error('Tu dois etre connecte.');
  }

  const index = data.likes.findIndex((like) => like.recipe_id === recipeId && like.user_id === user.id);
  if (index >= 0) {
    data.likes.splice(index, 1);
    saveData(data);
    return { liked: false };
  }

  data.likes.push({
    id: Date.now(),
    recipe_id: recipeId,
    user_id: user.id,
    created_at: nowIso()
  });
  saveData(data);
  return { liked: true };
}

function setRecipeRating(recipeId, stars) {
  const data = getData();
  const user = getCurrentUser();

  if (!user) {
    throw new Error('Tu dois etre connecte.');
  }

  const value = Number(stars);
  if (!Number.isInteger(value) || value < 1 || value > 5) {
    throw new Error('La note doit etre entre 1 et 5 etoiles.');
  }

  const recipe = data.recipes.find((candidate) => candidate.id === recipeId);
  if (!recipe) {
    throw new Error('Recette introuvable.');
  }

  const existing = data.ratings.find((rating) => rating.recipe_id === recipeId && rating.user_id === user.id);
  if (existing) {
    existing.stars = value;
    existing.created_at = nowIso();
  } else {
    data.ratings.push({
      id: nextId(data, 'rating'),
      recipe_id: recipeId,
      user_id: user.id,
      stars: value,
      created_at: nowIso()
    });
  }

  saveData(data);
}

function getMyRecipes() {
  const user = getCurrentUser();
  if (!user) {
    throw new Error('Tu dois etre connecte.');
  }

  const data = getData();
  return data.recipes
    .filter((recipe) => recipe.user_id === user.id)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

function listCompetitions() {
  const data = getData();
  const today = new Date();
  const competition = data.competitions[0] || getSingleCompetitionSeed();
  return [{ ...competition, status: computeCompetitionStatus(competition, today) }];
}

function createCompetition() {
  throw new Error('Le projet utilise une seule competition fixe.');
}

function submitRecipeToCompetition(competitionId, recipeId, monthKey = getMonthKey()) {
  const user = getCurrentUser();
  if (!user) {
    throw new Error('Tu dois etre connecte.');
  }

  const data = getData();
  const competition = data.competitions.find((item) => item.id === competitionId);
  const recipe = data.recipes.find((item) => item.id === recipeId);

  if (!competition) {
    throw new Error('Competition introuvable.');
  }

  if (!recipe) {
    throw new Error('Recette introuvable.');
  }

  if (computeCompetitionStatus(competition) !== 'Active') {
    throw new Error('La competition n est pas active.');
  }

  if (recipe.user_id !== user.id) {
    throw new Error('Tu peux seulement soumettre une de tes recettes.');
  }

  const userAlreadySubmitted = data.entries.some(
    (entry) =>
      entry.competition_id === competitionId &&
      entry.user_id === user.id &&
      getMonthKeyFromRecord(entry) === monthKey
  );

  if (userAlreadySubmitted) {
    throw new Error('Tu as deja soumis une recette pour ce mois.');
  }

  const alreadySubmitted = data.entries.some(
    (entry) =>
      entry.competition_id === competitionId &&
      entry.recipe_id === recipeId &&
      getMonthKeyFromRecord(entry) === monthKey
  );

  if (alreadySubmitted) {
    throw new Error('Cette recette est deja soumise.');
  }

  data.entries.push({
    id: nextId(data, 'entry'),
    competition_id: competitionId,
    recipe_id: recipeId,
    user_id: user.id,
    month_key: monthKey,
    created_at: nowIso()
  });

  saveData(data);
}

function voteForRecipe(competitionId, recipeId, monthKey = getMonthKey()) {
  const user = getCurrentUser();
  if (!user) {
    throw new Error('Tu dois etre connecte.');
  }

  const data = getData();
  const hasSubmittedRecipe = data.entries.some(
    (entry) =>
      entry.competition_id === competitionId &&
      entry.recipe_id === recipeId &&
      getMonthKeyFromRecord(entry) === monthKey
  );

  if (!hasSubmittedRecipe) {
    throw new Error('Recette non inscrite a cette competition.');
  }

  const alreadyVoted = data.votes.some(
    (vote) =>
      vote.competition_id === competitionId &&
      vote.user_id === user.id &&
      getMonthKeyFromRecord(vote) === monthKey
  );

  if (alreadyVoted) {
    throw new Error('Tu as deja vote ce mois-ci dans cette competition.');
  }

  const isContestantThisMonth = data.entries.some(
    (entry) =>
      entry.competition_id === competitionId &&
      entry.user_id === user.id &&
      getMonthKeyFromRecord(entry) === monthKey
  );

  if (isContestantThisMonth) {
    throw new Error('Les participants ne peuvent pas voter pendant le meme mois.');
  }

  data.votes.push({
    id: nextId(data, 'vote'),
    competition_id: competitionId,
    recipe_id: recipeId,
    user_id: user.id,
    month_key: monthKey,
    created_at: nowIso()
  });

  saveData(data);
}

function getCompetitionRanking(competitionId, monthKey = getMonthKey()) {
  const data = getData();
  const competitionEntries = data.entries.filter(
    (entry) => entry.competition_id === competitionId && getMonthKeyFromRecord(entry) === monthKey
  );

  const ranking = competitionEntries
    .map((entry) => {
      const recipe = data.recipes.find((item) => item.id === entry.recipe_id);
      const votes = data.votes.filter(
        (vote) =>
          vote.competition_id === competitionId &&
          vote.recipe_id === entry.recipe_id &&
          getMonthKeyFromRecord(vote) === monthKey
      ).length;
      const author = data.users.find((user) => user.id === entry.user_id);

      return {
        recipe_id: entry.recipe_id,
        user_id: entry.user_id,
        title: recipe ? recipe.title : 'Recette supprimee',
        author_name: author ? author.name : 'Utilisateur inconnu',
        image_url: recipe ? recipe.image_url : '',
        created_at: entry.created_at,
        votes
      };
    })
    .sort((a, b) => {
      if (b.votes !== a.votes) {
        return b.votes - a.votes;
      }
      return new Date(a.created_at) - new Date(b.created_at);
    });

  return {
    month_key: monthKey,
    ranking,
    winner: ranking[0] || null
  };
}

function getCompetitionMonthlyWinners(competitionId) {
  const data = getData();
  const keys = [...new Set(data.entries.filter((entry) => entry.competition_id === competitionId).map(getMonthKeyFromRecord))]
    .sort()
    .reverse();

  return keys
    .map((key) => {
      const result = getCompetitionRanking(competitionId, key);
      return {
        month_key: key,
        winner: result.winner
      };
    })
    .filter((item) => item.winner);
}

function getSingleCompetitionData(monthKey = getMonthKey()) {
  const competition = listCompetitions()[0];
  const rankingData = getCompetitionRanking(competition.id, monthKey);

  return {
    competition,
    month_key: monthKey,
    ranking: rankingData.ranking,
    winner: rankingData.winner,
    monthly_winners: getCompetitionMonthlyWinners(competition.id)
  };
}
