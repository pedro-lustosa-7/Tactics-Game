// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const fighting = function () {
  // Captura carta alvo
  var sourceCard = this;

  // Objeto da mistura
  return {
    // Armas
    weapons: {},
    // Adiciona armas de equipamentos à propriedade 'weapons'
    addEquipmentWeapons: function () {
      // Identificadores
      var equipmentWeapons = {
        bludgeon: {
          name: 'bludgeon', skill: 4, baseSkill: 0, type: 'melee'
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

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( sourceCard instanceof m.Humanoid );

      // Adiciona armas de equipamentos à propriedade, desde que já não existam
      for( let weapon in equipmentWeapons ) this.weapons[ weapon ] ??= equipmentWeapons[ weapon ];
    },
    // Adiciona armas de entes astrais à propriedade 'weapons'
    addAstralBeingWeapons: function () {
      // Identificadores
      var astralBeingWeapons = {
            rapture: {
              name: 'rapture', skill: 0, baseSkill: 0, type: 'global'
            },
            repress: {
              name: 'repress', skill: 0, baseSkill: 0, type: 'global'
            }
          },
          astralAttacks = [
            { name: 'rapture', staticModifier: 0, damage: { ether: 0 }, recovery: 0, range: 'G1' },
            { name: 'repress', staticModifier: 0, damage: { ether: 0 }, recovery: 0, range: 'G1' }
          ];

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( sourceCard instanceof m.AstralBeing );

      // Adiciona armas de entes astrais à propriedade, desde que ainda não existam
      for( let weapon in astralBeingWeapons ) this.weapons[ weapon ] ??= astralBeingWeapons[ weapon ];

      // Define valor inicial da habilidade de reprimir
      fighting.updateRepressSkill( { eventTarget: sourceCard } );

      // Evento para atualizar habilidade de reprimir conforme variação da energia de seu lutador
      m.events.cardContentEnd.energy.add( sourceCard, fighting.updateRepressSkill );

      // Adição de ataques das habilidades às manobras do lutador alvo
      for( let attack of astralAttacks ) {
        // Identificadores
        let sourceManeuvers = sourceCard.content.stats.effectivity.maneuvers;

        // Filtra ataques de mesmo nome que já existam
        if( sourceManeuvers.natural.current.attacks.find( sourceAttack => sourceAttack.name == attack.name ) ) continue;

        // Define dano do ataque
        attack.damage.ether = sourceCard.content.stats.attributes.current.power;

        // Adiciona ataque ao arranjo de ataques do lutador alvo
        for( let origin of [ 'base', 'current' ] ) sourceManeuvers.natural[ origin ].attacks.push( attack );
      }
    },
    // Define valores originais das habilidades de luta
    setBaseSkill: function () {
      // Definição dos valores originais
      for( let weapon in this.weapons ) this.weapons[ weapon ].baseSkill = this.weapons[ weapon ].skill;
    },
    // Aumenta habilidade em arma segundo íntegro passado, até valor máximo de 10
    increase: function ( amount, weapon ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( weapon in this.weapons );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Aumento da habilidade
      return this.weapons[ weapon ].skill = Math.min( this.weapons[ weapon ].skill + amount, 10 );
    },
    // Diminui habilidade em arma segundo íntegro passado, até valor mínimo de 1
    decrease: function ( amount, weapon ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( weapon in this.weapons );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Diminuição da habilidade
      return this.weapons[ weapon ].skill = Math.max( this.weapons[ weapon ].skill - amount, 1 );
    }
  }
};

// Métodos não configuráveis de 'fighting'
Object.defineProperties( fighting, {
  // Atualiza habilidade de reprimir conforme variação da energia de seu lutador
  updateRepressSkill: {
    value: function ( eventData ) {
      // Identificadores
      var { eventTarget: astralBeing } = eventData,
          weaponRepress = astralBeing.content.stats.combativeness.fighting.weapons.repress;

      // Sinaliza início da mudança de manobra
      m.events.cardContentStart.maneuver.emit( astralBeing, { trigger: 'updateRepressSkill', maneuverTarget: weaponRepress } );

      // Define e retorna novo valor da habilidade de reprimir
      weaponRepress.skill = Math.ceil( astralBeing.content.stats.attributes.current.energy / 4 );

      // Sinaliza fim da mudança de manobra
      m.events.cardContentEnd.maneuver.emit( astralBeing, { trigger: 'updateRepressSkill', maneuverTarget: weaponRepress } );
    }
  }
} );
