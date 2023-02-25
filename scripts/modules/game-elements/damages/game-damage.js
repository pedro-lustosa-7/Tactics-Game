// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameDamage = function ( config = {} ) {
  // Identificadores
  var { singlePoints, totalPoints } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( this.name && typeof this.name == 'string' && this.name.startsWith( 'damage-' ) );
    m.oAssert( [ 'physical', 'elemental', 'astral' ].includes( this.type ) );
    m.oAssert( Number.isInteger( singlePoints ) && singlePoints > 0 );
    m.oAssert( !totalPoints || Number.isInteger( totalPoints ) && totalPoints >= 0 );
  }

  // Superconstrutor
  PIXI.utils.EventEmitter.call( this );

  // Configurações pós-superconstrutor

  /// Atribuição de propriedades
  for( let key of [ 'singlePoints', 'totalPoints' ] ) this[ key ] = config[ key ] || this[ key ];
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

    /// Pontos de dano por ponto de ataque
    damage.singlePoints = 0;

    /// Pontos de dano totais
    damage.totalPoints = 0;

    /// Indica se dano é um crítico
    damage.isCritical = false;

    /// Indica se dano é uma escoriação
    damage.isGraze = false;

    /// Determina pontos de dano a serem infligidos a um ente
    damage.setTotalPoints = function ( being, attackPoints, penetration = 0 ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( being instanceof m.Being );
        m.oAssert( Number.isInteger( attackPoints ) && attackPoints >= 0 && attackPoints <= 10 );
        m.oAssert( Number.isInteger( penetration ) && penetration >= 0 );
      }

      // Identificadores
      var damageName = this.name.replace( /^damage-/, '' ),
          beingNaturalResistances = being.content.stats.effectivity.resistances.natural.current,
          beingGarments = Object.values( being.garments ?? {} ).filter( garment => garment.resistances );

      // Zera dano total atual
      this.totalPoints = 0;

      // Itera por pontos de ataque
      for( let i = 1; i <= attackPoints; i++ ) {
        // Identificadores
        let resistanceValue = 0;

        // Adiciona aos pontos de resistência valor da resistência natural alvo
        resistanceValue += beingNaturalResistances[ damageName ];

        // Itera por trajes do alvo
        for( let garment of beingGarments ) {
          // Filtra trajes cuja cobertura é excedida por ponto de ataque atual
          if( garment.coverage < i ) continue;

          // Adiciona aos pontos de resistência valor do traje alvo
          resistanceValue += garment.resistances[ damageName ];
        }

        // Subtrai da resistência valor passado de penetração, sob o valor mínimo de 0
        resistanceValue = Math.max( resistanceValue - penetration, 0 );

        // Incrementa pontos de dano totais com dano do ponto de ataque menos resistência aferida, sob o valor mínimo de 0
        this.totalPoints += Math.max( this.singlePoints - resistanceValue, 0 );
      }

      // Retorna dano
      return this;
    }

    /// Inflige pontos de dano a um ente
    damage.inflictPoints = function ( being, isToEnd = false ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( being instanceof m.Being );

      // Identificadores
      var beingAttributes = being.content.stats.attributes,
          targetAttribute = 'health' in beingAttributes.current ? 'health' : 'energy',
          eventTargets = [ this, being ];

      // Não executa função caso ente não esteja ativo
      if( !being.activity == 'active' ) return false;

      // Para caso infligimento do dano seja invalidado
      if( this.validateInfliction && !this.validateInfliction( being ) ) {
        // Caso dano seja de fogo, executa função de infligimento própria
        if( this instanceof m.DamageFire ) this.burn( being );

        // Encerra função
        return false;
      }

      // Sinaliza início do infligimento do dano
      for( let eventTarget of eventTargets ) m.events.damageChangeStart.inflict.emit( eventTarget, { damage: this, damageTarget: being } );

      // Reduz pontos de [vida/energia] do alvo
      beingAttributes.reduce( this.totalPoints, targetAttribute );

      // Caso [vida/energia] do alvo tenha sido zerada, remove-o
      if( !beingAttributes.current[ targetAttribute ] ) being.inactivate( isToEnd ? 'ended' : 'withdrawn' );

      // Sinaliza fim do infligimento do dano
      for( let eventTarget of eventTargets ) m.events.damageChangeEnd.inflict.emit( eventTarget, { damage: this, damageTarget: being } );

      // Retorna dano
      return this;
    }
  }
}

/// Propriedades do protótipo
GameDamage.prototype = Object.create( PIXI.utils.EventEmitter.prototype, {
  // Construtor
  constructor: { value: GameDamage }
} );
