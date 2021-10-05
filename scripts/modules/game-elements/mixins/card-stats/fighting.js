// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const fighting = {};

/// Propriedades iniciais
Object.defineProperties( fighting, {
  // Armas
  weapons: {
    value: {}, writable: true, enumerable: true
  },
  // Adiciona armas de equipamentos à propriedade 'weapons'
  addEquipmentWeapons: {
    value: function () {
      // Identificadores
      var equipmentWeapons = {
        club: {
          name: 'club', skill: 4, baseSkill: 0, type: 'melee'
        },
        sword: {
          name: 'sword', skill: 2, baseSkill: 0, type: 'melee'
        },
        axe: {
          name: 'axe', skill: 3, baseSkill: 0, type: 'melee'
        },
        spear: {
          name: 'spear', skill: 4, baseSkill: 0, type: 'melee'
        },
        shield: {
          name: 'shield', skill: 3, baseSkill: 0, type: 'melee'
        },
        sling: {
          name: 'sling', skill: 1, baseSkill: 0, type: 'ranged'
        },
        bow: {
          name: 'bow', skill: 2, baseSkill: 0, type: 'ranged'
        },
        crossbow: {
          name: 'crossbow', skill: 4, baseSkill: 0, type: 'ranged'
        }
      };

      // Adiciona armas de equipamentos à propriedade, desde que já não existam
      for( let weapon in equipmentWeapons ) this.weapons[ weapon ] ??= equipmentWeapons[ weapon ];
    },
    writable: true, enumerable: true
  },
  // Define valores originais das habilidades de luta
  setBaseSkill: {
    value: function () {
      // Definição dos valores originais
      for( let weapon in this.weapons ) this.weapons[ weapon ].baseSkill = this.weapons[ weapon ].skill;
    },
    writable: true, enumerable: true
  },
  // Aumenta habilidade em arma segundo íntegro passado, até valor máximo de 10
  increase: {
    value: function ( amount, weapon ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( weapon in this.weapons );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Aumento da habilidade
      return this.weapons[ weapon ].skill = Math.min( this.weapons[ weapon ].skill + amount, 10 );
    },
    writable: true, enumerable: true
  },
  // Diminui habilidade em arma segundo íntegro passado, até valor mínimo de 1
  decrease: {
    value: function ( amount, weapon ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( weapon in this.weapons );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Diminuição da habilidade
      return this.weapons[ weapon ].skill = Math.max( this.weapons[ weapon ].skill - amount, 1 );
    },
    writable: true, enumerable: true
  }
} );
