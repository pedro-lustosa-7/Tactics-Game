// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const displayTexts = {};

/// Propriedades iniciais
Object.defineProperties( displayTexts, {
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
          return '?';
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
          return '?';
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
          return '?';
      }
    },
    enumerable: true
  },
} );
