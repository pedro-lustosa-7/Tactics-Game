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
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'creature':
          return 'Criatura';
        case 'equipment':
          return 'Equipamento';
        case 'magic':
          return 'Magia';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para estatísticas diversas
  getStat: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'modifier':
          return 'Modificador';
        case 'penetration':
          return 'Penetração';
        case 'recovery':
          return 'Recuperação';
        case 'range':
          return 'Alcance';
        case 'coverage':
          return 'Cobertura';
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
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para raças
  getRace: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'human':
          return 'Humano';
        case 'orc':
          return 'Orque';
        case 'elf':
          return 'Elfo';
        case 'dwarf':
          return 'Anão';
        case 'halfing':
          return 'Halfing';
        case 'gnome':
          return 'Gnomo';
        case 'goblin':
          return 'Goblin';
        case 'ogre':
          return 'Ogro';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para nomes de cargo
  getRoleName: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'civilian':
          return 'Civil';
        case 'maceman':
          return 'Claveiro';
        case 'swordman':
          return 'Espadeiro';
        case 'axeman':
          return 'Machadeiro';
        case 'spearman':
          return 'Lanceiro';
        case 'slinger':
          return 'Fundeiro';
        case 'bowman':
          return 'Arqueiro';
        case 'crossbowman':
          return 'Besteiro';
        case 'theurgist':
          return 'Teurgo';
        case 'warlock':
          return 'Bruxo';
        case 'wizard':
          return 'Mago';
        case 'sorcerer':
          return 'Feiticeiro';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para tipos de cargo
  getRoleType: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'melee':
          return 'Combatente Próximo';
        case 'ranged':
          return 'Combatente Distante';
        case 'magical':
          return 'Combatente Mágico';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para posições de experiência
  getExperienceStatus: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'commander':
          return 'Comandante';
        case 'rookie':
          return 'Recruta';
        case 'regular':
          return 'Regular';
        case 'veteran':
          return 'Veterano';
        case 'elite':
          return 'de Elite';
        case 'novice':
          return 'Noviço';
        case 'disciple':
          return 'Discípulo';
        case 'adept':
          return 'Adepto';
        case 'master':
          return 'Mestre';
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
        case 0:
          return 'Nível 0';
        case 1:
          return 'Nível 1';
        case 2:
          return 'Nível 2';
        case 3:
          return 'Nível 3';
        case 4:
          return 'Nível 4';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para equipagens
  getEquipage: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'weapon':
          return 'Arma';
        case 'garment':
          return 'Traje';
        case 'implement':
          return 'Apetrecho';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para armas
  getWeapon: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'unarmed':
          return 'Desarmado';
        case 'club':
          return 'Clavas';
        case 'sword':
          return 'Espadas';
        case 'axe':
          return 'Machados';
        case 'spear':
          return 'Lanças';
        case 'shield':
          return 'Escudos';
        case 'sling':
          return 'Fundas';
        case 'bow':
          return 'Arcos';
        case 'crossbow':
          return 'Bestas';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para ataques
  getAttack: {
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
        case 'throw':
          return 'Arremessar';
        case 'shoot':
          return 'Disparar';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  },
  // Para defesas
  getDefense: {
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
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
        case 'apolar':
          return 'Apolar';
        case 'positive':
          return 'Positivo';
        case 'negative':
          return 'Negativo';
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
        case 'command':
          return 'Comando';
        case 'stats':
          return 'Estatísticas';
        case 'typeset':
          return 'Tipagem';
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
    value: function ( string ) {
      // Retorna texto equivalente a 'string'
      switch( string ) {
        case 'joins':
          return 'Junções';
        default:
          return defaultFallback;
      }
    },
    enumerable: true
  }
} );
