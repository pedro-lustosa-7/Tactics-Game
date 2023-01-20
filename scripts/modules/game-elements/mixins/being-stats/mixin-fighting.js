// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const mixinFighting = function () {
  // Identificadores
  var sourceCard = this,
      fightingObject = {};

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( this instanceof m.Being );

  // Armas
  fightingObject.weapons = {};

  // Aumenta habilidade em arma segundo íntegro passado, até valor máximo de 10
  fightingObject.increase = function ( number, weapon, isRaceSkill = false ) {
    // Identificadores
    var properties = [ 'skill' ].concat( isRaceSkill ? [ 'raceSkill' ] : [] );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( weapon in this.weapons );
      m.oAssert( number >= 0 );
      m.oAssert( Number.isInteger( number ) );
    }

    // Aumento da habilidade nas propriedades pertinentes
    for( let property of properties ) this.weapons[ weapon ][ property ] = Math.min( this.weapons[ weapon ][ property ] + number, 10 );

    // Reajusta pontos das manobras do ente
    sourceCard.content.stats.effectivity.maneuvers.setPoints();

    // Retorna habilidade alvo
    return this.weapons[ weapon ].skill;
  }

  // Diminui habilidade em arma segundo íntegro passado, até valor mínimo de 1
  fightingObject.decrease = function ( number, weapon, isRaceSkill = false ) {
    // Identificadores
    var properties = [ 'skill' ].concat( isRaceSkill ? [ 'raceSkill' ] : [] );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( weapon in this.weapons );
      m.oAssert( number >= 0 );
      m.oAssert( Number.isInteger( number ) );
    }

    // Aumento da habilidade nas propriedades pertinentes
    for( let property of properties ) this.weapons[ weapon ][ property ] = Math.max( this.weapons[ weapon ][ property ] - number, 1 );

    // Reajusta pontos das manobras do ente
    sourceCard.content.stats.effectivity.maneuvers.setPoints();

    // Retorna habilidade alvo
    return this.weapons[ weapon ].skill;
  }

  // Retorna objeto de luta
  return fightingObject;
};

// Métodos não configuráveis de 'mixinFighting'
Object.defineProperties( mixinFighting, {
  // Adiciona armas de entes astral passado à propriedade 'weapons'
  addAstralBeingWeapons: {
    value: function ( astralBeing ) {
      // Identificadores
      var astralBeingWeapons = {
            rapture: {
              name: 'rapture', raceSkill: 0, skill: 0, type: 'global'
            },
            repress: {
              name: 'repress', raceSkill: 0, skill: 0, type: 'global'
            }
          },
          astralAttacks = [
            new m.ManeuverRapture( { damage: { ether: 0 }, range: 'G1' } ),
            new m.ManeuverRepress( { damage: { ether: 0 }, range: 'G1' } )
          ];

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( [ m.Spirit, m.Demon ].some( constructor => astralBeing instanceof constructor ) );

      // Adiciona armas de entes astrais à propriedade alvo
      for( let weapon in astralBeingWeapons )
        astralBeing.content.stats.fighting.weapons[ weapon ] = astralBeingWeapons[ weapon ];

      // Define valor inicial da habilidade de reprimir
      mixinFighting.updateRepressSkill( { eventTarget: astralBeing } );

      // Evento para atualizar habilidade de reprimir conforme variação da energia de seu lutador
      m.events.cardContentEnd.energy.add( astralBeing, mixinFighting.updateRepressSkill );

      // Adição de ataques das habilidades às manobras do lutador alvo
      for( let attack of astralAttacks ) {
        // Identificadores
        let sourceManeuvers = astralBeing.content.stats.effectivity.maneuvers;

        // Filtra ataques de mesmo nome que já existam
        if( sourceManeuvers.natural.current.attacks.find( sourceAttack => sourceAttack.name == attack.name ) ) continue;

        // Define dano do ataque
        attack.damage.ether = astralBeing.content.stats.attributes.current.power;

        // Adiciona ataque ao arranjo de ataques do lutador alvo
        for( let origin of [ 'base', 'current' ] ) sourceManeuvers.natural[ origin ].attacks.push( attack );
      }
    }
  },
  // Atualiza habilidade de reprimir conforme variação da energia de seu lutador
  updateRepressSkill: {
    value: function ( eventData ) {
      // Identificadores
      var { eventTarget: astralBeing } = eventData,
          weaponRepress = astralBeing.content.stats.combativeness.fighting.weapons.repress;

      // Sinaliza início da mudança de manobra
      m.events.cardContentStart.maneuver.emit( astralBeing, { trigger: 'updateRepressSkill', maneuverTarget: weaponRepress } );

      // Define novo valor da habilidade de reprimir
      weaponRepress.skill = Math.ceil( astralBeing.content.stats.attributes.current.energy / 4 );

      // Sinaliza fim da mudança de manobra
      m.events.cardContentEnd.maneuver.emit( astralBeing, { trigger: 'updateRepressSkill', maneuverTarget: weaponRepress } );
    }
  }
} );
