// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Texto padrão de contingência
const defaultFallback = '?';

/// Base do módulo
export const displayTexts = {};

/// Propriedades iniciais
defineProperties: {
  // Para paridades
  displayTexts.getParity = function ( string, config = {} ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'odd':
        return config.plural ? 'Ímpares' : 'Ímpar';
      case 'even':
        return config.plural ? 'Pares' : 'Par';
      default:
        return defaultFallback;
    }
  }

  // Para atividades
  displayTexts.getActivity = function ( string, config = {} ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'active':
        return config.feminine && config.plural ? 'Ativas' :
               config.feminine                  ? 'Ativa' :
               config.plural                    ? 'Ativos' :
                                                  'Ativo';
      case 'suspended':
        return config.feminine && config.plural ? 'Suspensas' :
               config.feminine                  ? 'Suspensa' :
               config.plural                    ? 'Suspensos' :
                                                  'Suspenso';
      case 'withdrawn':
        return config.feminine && config.plural ? 'Afastadas' :
               config.feminine                  ? 'Afastada' :
               config.plural                    ? 'Afastados' :
                                                  'Afastado';
      case 'ended':
        return config.feminine && config.plural ? 'Findadas' :
               config.feminine                  ? 'Findada' :
               config.plural                    ? 'Findados' :
                                                  'Findado';
      default:
        return defaultFallback;
    }
  }

  // Para tipos primitivos
  displayTexts.getPrimitiveType = function ( string, config = {} ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'creature':
      case 'creatures':
        return config.plural ? 'Criaturas' : 'Criatura';
      case 'equipment':
      case 'equipments':
        return config.plural ? 'Equipamentos' : 'Equipamento';
      case 'magic':
      case 'magics':
        return config.plural ? 'Magias' : 'Magia';
      default:
        return defaultFallback;
    }
  }

  // Para tipagens
  displayTexts.getTypeset = function ( string, config = {} ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'environment':
        return config.plural ? 'Ambientes' : 'Ambiente';
      case 'attachability':
        return config.plural ? 'Vinculamentos' : 'Vinculamento';
      case 'race':
        return config.plural ? 'Raças' : 'Raça';
      case 'equipage':
        return config.plural ? 'Equipagens' : 'Equipagem';
      case 'path':
        return config.plural ? 'Sendas' : 'Senda';
      case 'size':
        return config.plural ? 'Tamanhos' : 'Tamanho';
      case 'weight':
        return config.plural ? 'Pesos' : 'Peso';
      case 'polarity':
        return config.plural ? 'Polaridades' : 'Polaridade';
      case 'role':
        return config.plural ? 'Atuações' : 'Atuação';
      case 'roleType':
        return config.plural ? 'Tipos de Atuação' : 'Tipo de Atuação';
      case 'experience':
        return config.plural ? 'Experiências' : 'Experiência';
      case 'experienceLevel':
        return config.plural ? 'Níveis de Experiência' : 'Nível de Experiência';
      case 'grade':
        return config.plural ? 'Categorias' : 'Categoria';
      case 'wielding':
        return config.plural ? 'Empunhaduras' : 'Empunhadura';
      case 'usage':
        return config.plural ? 'Usos' : 'Uso';
      case 'duration':
        return config.plural ? 'Durações' : 'Duração';
      case 'rarity':
        return config.plural ? 'Raridades' : 'Raridade';
      default:
        return defaultFallback;
    }
  }

  // Para estatísticas diversas
  displayTexts.getStat = function ( string, config = {} ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'attributes':
        return config.plural ? 'Atributos' : 'Atributo';
      case 'fighting':
        return config.plural ? 'Lutas' : 'Luta';
      case 'channeling':
        return config.plural ? 'Canalizações' : 'Canalização';
      case 'effectivity':
        return config.plural ? 'Efetividades' : 'Efetividade';
      case 'resistances':
        return config.plural ? 'Resistências' : 'Resistência';
      case 'modifier':
        return config.plural ? 'Modificadores' : 'Modificador';
      case 'penetration':
        return config.plural ? 'Penetrações' : 'Penetração';
      case 'recovery':
        return config.plural ? 'Recuperações' : 'Recuperação';
      case 'range':
        return config.plural ? 'Alcances' : 'Alcance';
      case 'coverage':
        return config.plural ? 'Coberturas' : 'Cobertura';
      case 'conductivity':
        return config.plural ? 'Condutividades' : 'Condutividade';
      case 'flowCost':
        return config.plural ? 'Custos de fluxo' : 'Custo de fluxo';
      case 'manaCost':
        return config.plural ? 'Custos de mana' : 'Custo de mana';
      case 'potency':
        return config.plural ? 'Potências' : 'Potência';
      default:
        return defaultFallback;
    }
  }

  // Para atributos
  displayTexts.getAttribute = function ( string ) {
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
  }

  // Para vinculamentos
  displayTexts.getAttachability = function ( string, config = {} ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case undefined:
        return 'Invinculável';
      case 'Being':
        return config.plural ? 'Entes' : 'Ente';
      case 'PhysicalBeing':
        return config.plural ? 'Entes Físicos' : 'Ente Físico';
      case 'BioticBeing':
        return config.plural ? 'Entes Bióticos' : 'Ente Biótico';
      case 'Humanoid':
        return config.plural ? 'Humanoides' : 'Humanoide';
      case 'Beast':
        return config.plural ? 'Bestas' : 'Besta';
      case 'Construct':
        return config.plural ? 'Constructos' : 'Constructo';
      case 'AstralBeing':
        return config.plural ? 'Entes Astrais' : 'Ente Astral';
      case 'Equipment':
        return config.plural ? 'Equipamentos' : 'Equipamento';
      case 'Weapon':
        return config.plural ? 'Armas' : 'Arma';
      case 'Garment':
        return config.plural ? 'Trajes' : 'Traje';
      case 'Implement':
        return config.plural ? 'Apetrechos' : 'Apetrecho';
      case 'Magic':
        return config.plural ? 'Magias' : 'Magia';
      case 'CardSlot':
        return config.plural ? 'Casas' : 'Casa';
      default:
        return defaultFallback;
    }
  }

  // Para usos
  displayTexts.getUsage = function ( string ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'static':
        return 'Estático';
      case 'dynamic':
        return 'Dinâmico';
      default:
        return defaultFallback;
    }
  }

  // Para raridades
  displayTexts.getRarity = function ( string, config = {} ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'common':
        return config.plural ? 'Comuns' : 'Comum';
      case 'uncommon':
        return config.plural ? 'Incomuns' : 'Incomum';
      case 'rare':
        return config.plural ? 'Raros' : 'Raro';
      case 'unique':
        return config.plural ? 'Únicos' : 'Único';
      default:
        return defaultFallback;
    }
  }

  // Para raças
  displayTexts.getRace = function ( string, config = {} ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'human':
        return config.plural ? 'Humanos' : 'Humano';
      case 'orc':
        return config.plural ? 'Orques' : 'Orque';
      case 'elf':
        return config.plural ? 'Elfos' : 'Elfo';
      case 'dwarf':
        return config.plural ? 'Anões' : 'Anão';
      case 'halfing':
        return config.plural ? 'Halfings' : 'Halfing';
      case 'gnome':
        return config.plural ? 'Gnomos' : 'Gnomo';
      case 'goblin':
        return config.plural ? 'Goblines' : 'Goblin';
      case 'ogre':
        return config.plural ? 'Ogros' : 'Ogro';
      case 'bear':
        return config.plural ? 'Ursos' : 'Urso';
      case 'wolf':
        return config.plural ? 'Lobos' : 'Lobo';
      case 'swarm':
        return config.plural ? 'Enxames' : 'Enxame';
      case 'undead':
        return config.plural ? 'Mortos-vivos' : 'Morto-vivo';
      case 'salamander':
        return config.plural ? 'Salamandras' : 'Salamandra';
      case 'golem':
        return config.plural ? 'Golens' : 'Golem';
      case 'tulpa':
        return config.plural ? 'Tulpas' : 'Tulpa';
      case 'spirit':
        return config.plural ? 'Espíritos' : 'Espírito';
      case 'demon':
        return config.plural ? 'Demônios' : 'Demônio';
      case 'angel':
        return config.plural ? 'Anjos' : 'Anjo';
      default:
        return defaultFallback;
    }
  }

  // Para ambientes
  displayTexts.getEnvironment = function ( string ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'physical':
        return 'Físico';
      case 'astral':
        return 'Astral';
      default:
        return defaultFallback;
    }
  }

  // Para nomes de atuação
  displayTexts.getRoleName = function ( string, config = {} ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'civilian':
        return config.plural ? 'Civis' : 'Civil';
      case 'maceman':
        return config.plural ? 'Claveiros' : 'Claveiro';
      case 'swordman':
        return config.plural ? 'Espadeiros' : 'Espadeiro';
      case 'axeman':
        return config.plural ? 'Machadeiros' : 'Machadeiro';
      case 'spearman':
        return config.plural ? 'Lanceiros' : 'Lanceiro';
      case 'slinger':
        return config.plural ? 'Fundeiros' : 'Fundeiro';
      case 'bowman':
        return config.plural ? 'Arqueiros' : 'Arqueiro';
      case 'crossbowman':
        return config.plural ? 'Besteiros' : 'Besteiro';
      case 'theurgist':
        return config.plural ? 'Teurgos' : 'Teurgo';
      case 'warlock':
        return config.plural ? 'Bruxos' : 'Bruxo';
      case 'wizard':
        return config.plural ? 'Magos' : 'Mago';
      case 'sorcerer':
        return config.plural ? 'Feiticeiros' : 'Feiticeiro';
      default:
        return defaultFallback;
    }
  }

  // Para tipos de atuação
  displayTexts.getRoleType = function ( string, config = {} ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'melee':
        return config.person && config.plural ? 'Combatentes Próximos' :
               config.person                   ? 'Combatente Próximo' :
               config.plural                   ? 'Combates Próximos' :
                                                  'Combate Próximo';
      case 'ranged':
        return config.person && config.plural ? 'Combatentes Distantes' :
               config.person                   ? 'Combatente Distante' :
               config.plural                   ? 'Combates Distantes' :
                                                  'Combate Distante';
      case 'magical':
        return config.person && config.plural ? 'Combatentes Mágicos' :
               config.person                   ? 'Combatente Mágico' :
               config.plural                   ? 'Combates Mágicos' :
                                                  'Combate Mágico';
      default:
        return defaultFallback;
    }
  }

  // Para categorias de experiência
  displayTexts.getExperienceGrade = function ( string, config = {} ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'commander':
        return config.plural ? 'Comandantes' : 'Comandante';
      case 'rookie':
        return config.plural ? 'Recrutas' : 'Recruta';
      case 'regular':
        return config.plural ? 'Regulares' : 'Regular';
      case 'veteran':
        return config.plural ? 'Veteranos' : 'Veterano';
      case 'elite':
        return config.plural ? 'Elitistas' : 'Elitista';
      case 'novice':
        return config.plural ? 'Noviços' : 'Noviço';
      case 'disciple':
        return config.plural ? 'Discípulos' : 'Discípulo';
      case 'adept':
        return config.plural ? 'Adeptos' : 'Adepto';
      case 'master':
        return config.plural ? 'Mestres' : 'Mestre';
      default:
        return defaultFallback;
    }
  }

  // Para níveis de experiência
  displayTexts.getExperienceLevel = function ( string ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 0:
      case '0':
        return 'Nível 0';
      case 1:
      case '1':
        return 'Nível 1';
      case 2:
      case '2':
        return 'Nível 2';
      case 3:
      case '3':
        return 'Nível 3';
      case 4:
      case '4':
        return 'Nível 4';
      default:
        return defaultFallback;
    }
  }

  // Para equipagens
  displayTexts.getEquipage = function ( string, config = {} ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'weapon':
        return config.plural ? 'Armas' : 'Arma';
      case 'garment':
        return config.plural ? 'Trajes' : 'Traje';
      case 'implement':
        return config.plural ? 'Apetrechos' : 'Apetrecho';
      default:
        return defaultFallback;
    }
  }

  // Para tamanhos
  displayTexts.getSize = function ( string ) {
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
  }

  // Para pesos
  displayTexts.getWeight = function ( string ) {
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
  }

  // Para categorias de equipamentos
  displayTexts.getEquipmentGrade = function ( string, config = {} ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'ordinary':
        return config.plural ? 'Ordinários' : 'Ordinário';
      case 'masterpiece':
        return config.plural ? 'Obras-Primas' : 'Obra-Prima';
      case 'artifact':
        return config.plural ? 'Artefatos' : 'Artefato';
      case 'relic':
        return config.plural ? 'Relíquias' : 'Relíquia';
      default:
        return defaultFallback;
    }
  }

  // Para empunhaduras
  displayTexts.getWielding = function ( string ) {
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
  }

  // Para armas
  displayTexts.getWeapon = function ( string, config = {} ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'unarmed':
        return 'Desarmado';
      case 'bludgeon':
        return config.plural ? 'Clavas' : 'Clava';
      case 'sword':
        return config.plural ? 'Espadas' : 'Espada';
      case 'axe':
        return config.plural ? 'Machados' : 'Machado';
      case 'spear':
        return config.plural ? 'Lanças' : 'Lança';
      case 'shield':
        return config.plural ? 'Escudos' : 'Escudo';
      case 'sling':
        return config.plural ? 'Fundas' : 'Funda';
      case 'bow':
        return config.plural ? 'Arcos' : 'Arco';
      case 'crossbow':
        return config.plural ? 'Bestas' : 'Besta';
      default:
        return defaultFallback;
    }
  }

  // Para manobras
  displayTexts.getManeuver = function ( string ) {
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
  }

  // Para danos
  displayTexts.getDamage = function ( string ) {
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
  }

  // Para sendas
  displayTexts.getPath = function ( string ) {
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
  }

  // Para polaridades
  displayTexts.getPolarity = function ( string ) {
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
  }

  // Para durações
  displayTexts.getDuration = function ( string ) {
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
  }

  // Para telas
  displayTexts.getScreen = function ( string ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'loading-screen':
      case 'LoadingScreen':
        return 'Tela de Carregamento';
      case 'opening-screen':
      case 'OpeningScreen':
        return 'Tela de Abertura';
      case 'board-screen':
      case 'BoardScreen':
        return 'Tela de Partidas';
      case 'deck-viewing-screen':
      case 'DeckViewingScreen':
        return 'Tela de Visualização de Baralhos';
      case 'deck-building-screen':
      case 'DeckBuildingScreen':
        return 'Tela de Montagem de Baralhos';
      default:
        return defaultFallback;
    }
  }

  // Para componentes de molduras
  displayTexts.getFrameComponent = function ( string ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'cardData':
        return 'Dados';
      case 'cardStats':
        return 'Estatísticas';
      case 'cardCommand':
        return 'Comando';
      case 'cardEffects':
        return 'Efeitos';
      case 'cardFlavor':
        return 'Temática';
      case 'mainDeck':
        return 'Baralho Principal';
      case 'sideDeck':
        return 'Baralho Coadjuvante';
      case 'validation':
        return 'Validação';
      default:
        return defaultFallback;
    }
  }

  // Para baralhos
  displayTexts.getDeck = function ( string ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'mainDeck':
      case 'main-deck':
        return 'Baralho Principal';
      case 'sideDeck':
      case 'side-deck':
        return 'Baralho Coadjuvante';
      default:
        return defaultFallback;
    }
  }

  // Para valores não categorizados
  displayTexts.getMisc = function ( string, config = {} ) {
    // Retorna texto equivalente a 'string'
    switch( string ) {
      case 'primitiveType':
        return config.plural ? 'Tipos Primitivos' : 'Tipo Primitivo';
      case 'attachments':
        return config.plural ? 'Vinculados' : 'Vinculado';
      case 'weightScore':
        return 'Contagem de Peso';
      case 'hands':
        return 'Mãos';
      case 'target':
        return config.plural ? 'Alvos' : 'Alvo';
      case 'coin':
        return config.plural ? 'Moedas' : 'Moeda';
      case 'fatePoints':
        return config.plural ? 'Pontos de destino' : 'Ponto de destino';
      default:
        return defaultFallback;
    }
  }
}
