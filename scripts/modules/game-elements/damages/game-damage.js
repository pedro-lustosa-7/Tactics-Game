// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameDamage = function ( config = {} ) {
  // Identificadores
  var { points: damagePoints } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( this.name && typeof this.name == 'string' && this.name.startsWith( 'damage-' ) );
    m.oAssert( [ 'physical', 'elemental', 'astral' ].includes( this.type ) );
    m.oAssert( Number.isInteger( damagePoints ) && damagePoints > 0 );
  }

  // Superconstrutor
  PIXI.utils.EventEmitter.call( this );

  // Configurações pós-superconstrutor

  /// Atribuição dos pontos de dano
  this.points = damagePoints;
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GameDamage.init = function ( damage ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( damage instanceof GameDamage );

    // Atribuição de propriedades iniciais

    /// Nome
    damage.name = '';

    /// Tipo de dano
    damage.type = '';

    /// Pontos de dano
    damage.points = 0;

    /// Calcula pontos de dano a serem infligidos a um alvo
    damage.gaugePoints = function ( target, attackPoints, penetration = 0 ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( target instanceof m.Being );
        m.oAssert( Number.isInteger( attackPoints ) && attackPoints >= 0 && attackPoints <= 10 );
        m.oAssert( Number.isInteger( penetration ) && penetration >= 0 );
      }

      // Identificadores
      var damageName = this.name.replace( /^damage-/, '' ),
          targetNaturalResistances = target.content.stats.effectivity.resistances.natural.current,
          targetGarments = Object.values( target.garments ?? {} ).filter( garment => garment.resistances ),
          totalDamage = 0;

      // Itera por pontos de ataque
      for( let i = 1; i <= attackPoints; i++ ) {
        // Identificadores
        let resistanceValue = 0;

        // Adiciona aos pontos de resistência valor da resistência natural alvo
        resistanceValue += targetNaturalResistances[ damageName ];

        // Itera por trajes do alvo
        for( let garment of targetGarments ) {
          // Filtra trajes cuja cobertura é excedida por ponto de ataque atual
          if( garment.coverage < i ) continue;

          // Adiciona aos pontos de resistência valor do traje alvo
          resistanceValue += garment.resistances[ damageName ];
        }

        // Subtrai da resistência valor passado de penetração, sob o valor mínimo de 0
        resistanceValue = Math.max( resistanceValue - penetration, 0 );

        // Incrementa dano total com dano do ponto de ataque menos resistência aferida, sob o valor mínimo de 0
        totalDamage += Math.max( this.points - resistanceValue, 0 );
      }

      // Retorna dano previsto a ser infligido
      return totalDamage;
    }

    /// Inflige pontos de dano a um alvo
    damage.inflictPoints = function ( target, damagePoints, isToEnd = false ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( target instanceof m.Being );
        m.oAssert( Number.isInteger( damagePoints ) && damagePoints >= 0 );
      }

      // Identificadores
      var beingAttributes = target.content.stats.attributes,
          targetAttribute = 'health' in beingAttributes.current ? 'health' : 'energy',
          eventTargets = [ this, target ];

      // Não executa função caso ente não esteja ativo
      if( !target.activity == 'active' ) return false;

      // Não executa função caso infligimento do dano seja invalidado
      if( this.validateInfliction && !this.validateInfliction( target, damagePoints ) ) return false;

      // Sinaliza início do infligimento do dano
      for( let eventTarget of eventTargets ) m.events.damageChangeStart.inflict.emit( eventTarget, { damageTarget: target, damagePoints: damagePoints } );

      // Reduz pontos de [vida/energia] do alvo
      beingAttributes.reduce( damagePoints, targetAttribute );

      // Caso [vida/energia] do alvo tenha sido zerada, remove-o
      if( !beingAttributes.current[ targetAttribute ] ) target.inactivate( isToEnd ? 'ended' : 'withdrawn' );

      // Sinaliza fim do infligimento do dano
      for( let eventTarget of eventTargets ) m.events.damageChangeEnd.inflict.emit( eventTarget, { damageTarget: target, damagePoints: damagePoints } );

      // Retorna alvo do dano
      return target;
    }
  }
}

/// Propriedades do protótipo
GameDamage.prototype = Object.create( PIXI.utils.EventEmitter.prototype, {
  // Construtor
  constructor: { value: GameDamage }
} );
