// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Texto padrão de contingência
const defaultFallback = '?';

/// Base do módulo
export const displayTexts = {};

/// Propriedades iniciais
Object.defineProperties( displayTexts, {
  // Para tipos primitivos
  getPrimitiveType: {
    value: function ( string, config ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'creature':
          return config?.plural ? 'Criaturas' : 'Criatura';
        case 'equipment':
          return config?.plural ? 'Equipamentos' : 'Equipamento';
        case 'magic':
          return config?.plural ? 'Magias' : 'Magia';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para tipagens
  getTypeset: {
    value: function ( string, config ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'environment':
          return config?.plural ? 'Ambientes' : 'Ambiente';
        case 'attachability':
          return config?.plural ? 'Vinculamentos' : 'Vinculamento';
        case 'race':
          return config?.plural ? 'Raças' : 'Raça';
        case 'equipage':
          return config?.plural ? 'Equipagens' : 'Equipagem';
        case 'path':
          return config?.plural ? 'Sendas' : 'Senda';
        case 'size':
          return config?.plural ? 'Tamanhos' : 'Tamanho';
        case 'weight':
          return config?.plural ? 'Pesos' : 'Peso';
        case 'polarity':
          return config?.plural ? 'Polaridades' : 'Polaridade';
        case 'role':
          return config?.plural ? 'Atuações' : 'Atuação';
        case 'roleType':
          return config?.plural ? 'Tipos de Atuação' : 'Tipo de Atuação';
        case 'experience':
          return config?.plural ? 'Experiências' : 'Experiência';
        case 'experienceLevel':
          return config?.plural ? 'Níveis de Experiência' : 'Nível de Experiência';
        case 'grade':
          return config?.plural ? 'Categorias' : 'Categoria';
        case 'wielding':
          return config?.plural ? 'Empunhaduras' : 'Empunhadura';
        case 'usage':
          return config?.plural ? 'Usos' : 'Uso';
        case 'duration':
          return config?.plural ? 'Durações' : 'Duração';
        case 'rarity':
          return config?.plural ? 'Raridades' : 'Raridade';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para estatísticas diversas
  getStat: {
    value: function ( string, config ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'attributes':
          return config?.plural ? 'Atributos' : 'Atributo';
        case 'fighting':
          return config?.plural ? 'Lutas' : 'Luta';
        case 'channeling':
          return config?.plural ? 'Canalizações' : 'Canalização';
        case 'effectivity':
          return config?.plural ? 'Efetividades' : 'Efetividade';
        case 'resistances':
          return config?.plural ? 'Resistências' : 'Resistência';
        case 'modifier':
          return config?.plural ? 'Modificadores' : 'Modificador';
        case 'penetration':
          return config?.plural ? 'Penetrações' : 'Penetração';
        case 'recovery':
          return config?.plural ? 'Recuperações' : 'Recuperação';
        case 'range':
          return config?.plural ? 'Alcances' : 'Alcance';
        case 'coverage':
          return config?.plural ? 'Coberturas' : 'Cobertura';
        case 'conductivity':
          return config?.plural ? 'Condutividades' : 'Condutividade';
        case 'flowCost':
          return config?.plural ? 'Custos de fluxo' : 'Custo de fluxo';
        case 'manaCost':
          return config?.plural ? 'Custos de mana' : 'Custo de mana';
        case 'potency':
          return config?.plural ? 'Potências' : 'Potência';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para atributos
  getAttribute: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'health':
          return 'Vida';
        case 'initiative':
          return 'Iniciativa';
        case 'stamina':
          return 'Vigor';
        case 'agility':
          return 'Agilidade';
        case 'will':
          return 'Vontade';
        case 'energy':
          return 'Energia';
        case 'power':
          return 'Poder';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para vinculamentos
  getAttachability: {
    value: function ( string, config ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case undefined:
          return 'Invinculável';
        case 'Being':
          return config?.plural ? 'Entes' : 'Ente';
        case 'PhysicalBeing':
          return config?.plural ? 'Entes Físicos' : 'Ente Físico';
        case 'BioticBeing':
          return config?.plural ? 'Entes Bióticos' : 'Ente Biótico';
        case 'Humanoid':
          return config?.plural ? 'Humanoides' : 'Humanoide';
        case 'Beast':
          return config?.plural ? 'Bestas' : 'Besta';
        case 'Construct':
          return config?.plural ? 'Constructos' : 'Constructo';
        case 'AstralBeing':
          return config?.plural ? 'Entes Astrais' : 'Ente Astral';
        case 'Equipment':
          return config?.plural ? 'Equipamentos' : 'Equipamento';
        case 'Weapon':
          return config?.plural ? 'Armas' : 'Arma';
        case 'Garment':
          return config?.plural ? 'Trajes' : 'Traje';
        case 'Implement':
          return config?.plural ? 'Apetrechos' : 'Apetrecho';
        case 'Magic':
          return config?.plural ? 'Magias' : 'Magia';
        case 'CardSlot':
          return config?.plural ? 'Casas' : 'Casa';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para usos
  getUsage: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'static':
          return 'Estático';
        case 'dynamic':
          return 'Dinâmico';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para raridades
  getRarity: {
    value: function ( string, config ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'common':
          return config?.plural ? 'Comuns' : 'Comum';
        case 'uncommon':
          return config?.plural ? 'Incomuns' : 'Incomum';
        case 'rare':
          return config?.plural ? 'Raros' : 'Raro';
        case 'unique':
          return config?.plural ? 'Únicos' : 'Único';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para raças
  getRace: {
    value: function ( string, config ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'human':
          return config?.plural ? 'Humanos' : 'Humano';
        case 'orc':
          return config?.plural ? 'Orques' : 'Orque';
        case 'elf':
          return config?.plural ? 'Elfos' : 'Elfo';
        case 'dwarf':
          return config?.plural ? 'Anões' : 'Anão';
        case 'halfing':
          return config?.plural ? 'Halfings' : 'Halfing';
        case 'gnome':
          return config?.plural ? 'Gnomos' : 'Gnomo';
        case 'goblin':
          return config?.plural ? 'Goblines' : 'Goblin';
        case 'ogre':
          return config?.plural ? 'Ogros' : 'Ogro';
        case 'bear':
          return config?.plural ? 'Ursos' : 'Urso';
        case 'wolf':
          return config?.plural ? 'Lobos' : 'Lobo';
        case 'swarm':
          return config?.plural ? 'Enxames' : 'Enxame';
        case 'undead':
          return config?.plural ? 'Mortos-vivos' : 'Morto-vivo';
        case 'salamander':
          return config?.plural ? 'Salamandras' : 'Salamandra';
        case 'golem':
          return config?.plural ? 'Golens' : 'Golem';
        case 'tulpa':
          return config?.plural ? 'Tulpas' : 'Tulpa';
        case 'spirit':
          return config?.plural ? 'Espíritos' : 'Espírito';
        case 'demon':
          return config?.plural ? 'Demônios' : 'Demônio';
        case 'angel':
          return config?.plural ? 'Anjos' : 'Anjo';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para ambientes
  getEnvironment: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'physical':
          return 'Físico';
        case 'astral':
          return 'Astral';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para nomes de atuação
  getRoleName: {
    value: function ( string, config ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'civilian':
          return config?.plural ? 'Civis' : 'Civil';
        case 'maceman':
          return config?.plural ? 'Claveiros' : 'Claveiro';
        case 'swordman':
          return config?.plural ? 'Espadeiros' : 'Espadeiro';
        case 'axeman':
          return config?.plural ? 'Machadeiros' : 'Machadeiro';
        case 'spearman':
          return config?.plural ? 'Lanceiros' : 'Lanceiro';
        case 'slinger':
          return config?.plural ? 'Fundeiros' : 'Fundeiro';
        case 'bowman':
          return config?.plural ? 'Arqueiros' : 'Arqueiro';
        case 'crossbowman':
          return config?.plural ? 'Besteiros' : 'Besteiro';
        case 'theurgist':
          return config?.plural ? 'Teurgos' : 'Teurgo';
        case 'warlock':
          return config?.plural ? 'Bruxos' : 'Bruxo';
        case 'wizard':
          return config?.plural ? 'Magos' : 'Mago';
        case 'sorcerer':
          return config?.plural ? 'Feiticeiros' : 'Feiticeiro';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para tipos de atuação
  getRoleType: {
    value: function ( string, config ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'melee':
          return config?.person && config?.plural ? 'Combatentes Próximos' :
                 config?.person                   ? 'Combatente Próximo' :
                 config?.plural                   ? 'Combates Próximos' :
                                                    'Combate Próximo';
        case 'ranged':
          return config?.person && config?.plural ? 'Combatentes Distantes' :
                 config?.person                   ? 'Combatente Distante' :
                 config?.plural                   ? 'Combates Distantes' :
                                                    'Combate Distante';
        case 'magical':
          return config?.person && config?.plural ? 'Combatentes Mágicos' :
                 config?.person                   ? 'Combatente Mágico' :
                 config?.plural                   ? 'Combates Mágicos' :
                                                    'Combate Mágico';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para categorias de experiência
  getExperienceGrade: {
    value: function ( string, config ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'commander':
          return config?.plural ? 'Comandantes' : 'Comandante';
        case 'rookie':
          return config?.plural ? 'Recrutas' : 'Recruta';
        case 'regular':
          return config?.plural ? 'Regulares' : 'Regular';
        case 'veteran':
          return config?.plural ? 'Veteranos' : 'Veterano';
        case 'elite':
          return config?.plural ? 'Elitistas' : 'Elitista';
        case 'novice':
          return config?.plural ? 'Noviços' : 'Noviço';
        case 'disciple':
          return config?.plural ? 'Discípulos' : 'Discípulo';
        case 'adept':
          return config?.plural ? 'Adeptos' : 'Adepto';
        case 'master':
          return config?.plural ? 'Mestres' : 'Mestre';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para níveis de experiência
  getExperienceLevel: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case '0':
          return 'Nível 0';
        case '1':
          return 'Nível 1';
        case '2':
          return 'Nível 2';
        case '3':
          return 'Nível 3';
        case '4':
          return 'Nível 4';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para equipagens
  getEquipage: {
    value: function ( string, config ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'weapon':
          return config?.plural ? 'Armas' : 'Arma';
        case 'garment':
          return config?.plural ? 'Trajes' : 'Traje';
        case 'implement':
          return config?.plural ? 'Apetrechos' : 'Apetrecho';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para tamanhos
  getSize: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case null:
        case 'null':
          return 'Nulo';
        case 'small':
          return 'Pequeno';
        case 'medium':
          return 'Médio';
        case 'large':
          return 'Grande';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para pesos
  getWeight: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'light':
          return 'Leve';
        case 'medium':
          return 'Médio';
        case 'heavy':
          return 'Pesado';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para categorias de equipamentos
  getEquipmentGrade: {
    value: function ( string, config ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'normal':
          return config?.plural ? 'Normais' : 'Normal';
        case 'masterpiece':
          return config?.plural ? 'Obras-Primas' : 'Obra-Prima';
        case 'magical':
          return config?.plural ? 'Mágicos' : 'Mágico';
        case 'artifact':
          return config?.plural ? 'Artefatos' : 'Artefato';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para empunhaduras
  getWielding: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'no-handed':
          return 'Amanual';
        case 'one-handed':
          return 'Unimanual';
        case 'two-handed':
          return 'Bimanual';
        case 'multi-handed':
          return 'Multimanual';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para armas
  getWeapon: {
    value: function ( string, config ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'unarmed':
          return 'Desarmado';
        case 'club':
          return config?.plural ? 'Clavas' : 'Clava';
        case 'sword':
          return config?.plural ? 'Espadas' : 'Espada';
        case 'axe':
          return config?.plural ? 'Machados' : 'Machado';
        case 'spear':
          return config?.plural ? 'Lanças' : 'Lança';
        case 'shield':
          return config?.plural ? 'Escudos' : 'Escudo';
        case 'sling':
          return config?.plural ? 'Fundas' : 'Funda';
        case 'bow':
          return config?.plural ? 'Arcos' : 'Arco';
        case 'crossbow':
          return config?.plural ? 'Bestas' : 'Besta';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para manobras
  getManeuver: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'unarmed':
          return 'Desarmado';
        case 'bash':
          return 'Bater';
        case 'cut':
          return 'Cortar';
        case 'thrust':
          return 'Perfurar';
        case 'shoot':
          return 'Disparar';
        case 'throw':
          return 'Arremessar';
        case 'scratch':
          return 'Arranhar';
        case 'bite':
          return 'Morder';
        case 'swarm':
          return 'Enxamear';
        case 'burn':
          return 'Incendiar';
        case 'rapture':
          return 'Arrebatar';
        case 'repress':
          return 'Reprimir';
        case 'dodge':
          return 'Esquivar';
        case 'block':
          return 'Bloquear';
        case 'repel':
          return 'Repelir';
        case 'cover':
          return 'Cobrir';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para danos
  getDamage: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'concussion':
          return 'Concussão';
        case 'pierce':
          return 'Perfuração';
        case 'slash':
          return 'Corte';
        case 'fire':
          return 'Fogo';
        case 'shock':
          return 'Choque';
        case 'mana':
          return 'Mana';
        case 'ether':
          return 'Éter';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para sendas
  getPath: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'metoth':
          return 'Metoth';
        case 'enoth':
          return 'Enoth';
        case 'powth':
          return 'Powth';
        case 'voth':
          return 'Voth';
        case 'faoth':
          return 'Faoth';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para polaridades
  getPolarity: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'positive':
          return 'Positivo';
        case 'apolar':
          return 'Apolar';
        case 'negative':
          return 'Negativo';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para durações
  getDuration: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'immediate':
          return 'Imediata';
        case 'sustained':
          return 'Sustentada';
        case 'persistent':
          return 'Persistente';
        case 'permanent':
          return 'Permanente';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para componentes de cartas
  getCardComponent: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'data':
          return 'Dados';
        case 'stats':
          return 'Estatísticas';
        case 'command':
          return 'Comando';
        case 'effects':
          return 'Efeitos';
        case 'flavor':
          return 'Temática';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para valores não categorizados
  getMisc: {
    value: function ( string, config ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'primitiveType':
          return config?.plural ? 'Tipos Primitivos' : 'Tipo Primitivo';
        case 'attachments':
          return config?.plural ? 'Vinculados' : 'Vinculado';
        case 'weightScore':
          return 'Contagem de Peso';
        case 'hands':
          return 'Mãos';
        case 'joins':
          return config?.plural ? 'Junções' : 'Junção';
        case 'target':
          return config?.plural ? 'Alvos' : 'Alvo';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  }
} );
