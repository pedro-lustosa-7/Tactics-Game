// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const DamageBlunt = function ( config = {} ) {
  // Iniciação de propriedades
  DamageBlunt.init( this );

  // Superconstrutor
  m.GameDamage.call( this, config );

  // Eventos

  /// Para atordoar alvo do dano, quando atendidas as condições para tal
  m.events.damageChangeEnd.inflict.add( this, this.stunTarget );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  DamageBlunt.init = function ( damage ) {
    // Chama 'init' ascendente
    m.GameDamage.init( damage );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( damage instanceof DamageBlunt );

    // Atribuição de propriedades iniciais

    /// Nome
    damage.name = 'damage-blunt';

    /// Tipo de dano
    damage.type = 'physical';

    /// Atordoa alvo do dano
    damage.stunTarget = function ( eventData = {} ) {
      // Identificadores
      var { eventCategory, eventType, damageTarget: being } = eventData,
          matchFlow = m.GameMatch.current.flow;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( eventCategory == 'damage-change' && eventType == 'inflict' );
        m.oAssert( being instanceof m.Being );
      }

      // Não executa função caso ente alvo não seja biótico
      if( !( being instanceof m.BioticBeing ) ) return false;

      // Não executa função caso não se esteja no período do combate
      if( !( matchFlow.period instanceof m.CombatPeriod ) ) return false;

      // Não executa função caso dano não tenha sido um crítico
      if( !this.isCritical ) return false;

      // Atordoa ente alvo
      new m.ConditionStunned().apply( being, matchFlow.parity );
    };
  }
}

/// Propriedades do protótipo
DamageBlunt.prototype = Object.create( m.GameDamage.prototype, {
  // Construtor
  constructor: { value: DamageBlunt }
} );
