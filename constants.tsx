
import { Perfume } from './types';

export const MOCK_PERFUMES: Perfume[] = [
  {
    id: '1',
    name: 'Noir Absolu',
    brand: 'CATUNDAGABRIEL',
    price: 850,
    imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=600&h=800',
    description: 'Uma fragrância misteriosa com notas de oud e sândalo.',
    notes: {
      top: ['Pimenta Rosa', 'Bergamota'],
      heart: ['Oud', 'Rosa Búlgara'],
      base: ['Sândalo', 'Âmbar']
    },
    characteristics: {
      intensity: 90,
      sweetness: 30,
      freshness: 20,
      longevity: 95
    }
  },
  {
    id: '2',
    name: 'Lumière d\'Été',
    brand: 'CATUNDAGABRIEL',
    price: 620,
    imageUrl: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=600&h=800',
    description: 'A leveza de uma tarde ensolarada em um frasco.',
    notes: {
      top: ['Limão Siciliano', 'Neroli'],
      heart: ['Jasmim', 'Chá Verde'],
      base: ['Almíscar Branco', 'Cedro']
    },
    characteristics: {
      intensity: 50,
      sweetness: 40,
      freshness: 90,
      longevity: 60
    }
  },
  {
    id: '3',
    name: 'Oud Suprême',
    brand: 'CATUNDAGABRIEL',
    price: 1200,
    imageUrl: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=600&h=800',
    description: 'A máxima expressão do luxo oriental.',
    notes: {
      top: ['Açafrão', 'Canela'],
      heart: ['Oud Real', 'Patchouli'],
      base: ['Couro', 'Baunilha de Madagascar']
    },
    characteristics: {
      intensity: 100,
      sweetness: 20,
      freshness: 10,
      longevity: 100
    }
  },
  {
    id: '4',
    name: 'Jardin de Verre',
    brand: 'CATUNDAGABRIEL',
    price: 580,
    imageUrl: 'https://images.unsplash.com/photo-1512777576244-b846ac3d816f?auto=format&fit=crop&q=80&w=600&h=800',
    description: 'Frescor cristalino inspirado nos jardins de inverno.',
    notes: {
      top: ['Menta Coridiana', 'Lavanda'],
      heart: ['Vetiver', 'Folhas de Violeta'],
      base: ['Musgo de Carvalho', 'Ambroxan']
    },
    characteristics: {
      intensity: 40,
      sweetness: 10,
      freshness: 100,
      longevity: 70
    }
  },
  {
    id: '5',
    name: 'Ambre Soirée',
    brand: 'CATUNDAGABRIEL',
    price: 950,
    imageUrl: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&q=80&w=600&h=800',
    description: 'O calor envolvente de uma noite inesquecível.',
    notes: {
      top: ['Cardamomo', 'Mel'],
      heart: ['Âmbar', 'Tabaco'],
      base: ['Fava Tonka', 'Benjoim']
    },
    characteristics: {
      intensity: 85,
      sweetness: 60,
      freshness: 15,
      longevity: 90
    }
  },
  {
    id: '6',
    name: 'Iris Nobile',
    brand: 'CATUNDAGABRIEL',
    price: 740,
    imageUrl: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?auto=format&fit=crop&q=80&w=600&h=800',
    description: 'A elegância atemporal da íris florentina.',
    notes: {
      top: ['Mandarina', 'Anis Estrelado'],
      heart: ['Íris', 'Ylang Ylang'],
      base: ['Patchouli', 'Musk']
    },
    characteristics: {
      intensity: 65,
      sweetness: 45,
      freshness: 50,
      longevity: 80
    }
  },
  {
    id: '7',
    name: 'Cuir Royale',
    brand: 'CATUNDAGABRIEL',
    price: 1100,
    imageUrl: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&q=80&w=600&h=800',
    description: 'Couro robusto suavizado por especiarias finas.',
    notes: {
      top: ['Pimenta Preta', 'Noz-moscada'],
      heart: ['Couro da Toscana', 'Cedro'],
      base: ['Vetiver', 'Tabaco']
    },
    characteristics: {
      intensity: 95,
      sweetness: 15,
      freshness: 10,
      longevity: 98
    }
  },
  {
    id: '8',
    name: 'Velvet Rose',
    brand: 'CATUNDAGABRIEL',
    price: 890,
    imageUrl: 'https://images.unsplash.com/photo-1590156191102-47530638541c?auto=format&fit=crop&q=80&w=600&h=800',
    description: 'Uma rosa damascena colhida ao amanhecer.',
    notes: {
      top: ['Lichia', 'Pera'],
      heart: ['Rosa Damascena', 'Incenso'],
      base: ['Madeira de Agar', 'Âmbar Negro']
    },
    characteristics: {
      intensity: 75,
      sweetness: 70,
      freshness: 40,
      longevity: 85
    }
  }
];
