// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Humanoid = function ( config ) {
  // Identificadores
  var [ content, typeset, stats, attributes ] = [ this.content, this.content.typeset, this.content.stats, this.content.stats.attributes ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert(
      [ 'swordman', 'maceman', 'axeman', 'spearman',
        'slinger', 'bowman', 'crossbowman',
        'theurgist', 'warlock', 'wizard', 'sorcerer'
      ].includes( typeset.role.name )
    );
    m.oAssert( [ 'rookie', 'novice', 'regular', 'disciple', 'veteran', 'adept', 'elite', 'master' ].includes( typeset.experience.status ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Tipagem
  { let [ role, experience ] = [ typeset.role, typeset.experience ];

    // Tipo do cargo
    role.type =
      ( function () {
        switch( role.name ) {
          case 'swordman':
          case 'maceman':
          case 'axeman':
          case 'spearman':
            return 'melee';
          case 'slinger':
          case 'bowman':
          case 'crossbowman':
            return 'ranged';
          case 'theurgist':
          case 'warlock':
          case 'wizard':
          case 'sorcerer':
            return 'magical';
        }
      } )();

    // Nível de experiência
    if( !experience.level ) experience.level =
      ( function () {
        switch( experience.status ) {
          case 'rookie':
          case 'novice':
            return 1;
          case 'regular':
          case 'disciple':
            return 2;
          case 'veteran':
          case 'adept':
            return 3;
          case 'elite':
          case 'master':
            return 4;
        }
      } )();
  }

  //// Estatísticas
  { let [ roleType, combativeness ] = [ typeset.role.type, stats.combativeness ];

    // Atributos
    switch( typeset.experience.level ) {
      case 0:
        for( let attribute of [ 'health', 'initiative', 'stamina', 'agility', 'will' ] ) attributes.decrease( attribute, 2 );
        break;
      case 1:
        if( roleType == 'melee' ) {
          for( let attribute of [ 'initiative', 'will' ] ) attributes.decrease( attribute, 2 );
        }
        else if( roleType == 'ranged' ) {
          for( let attribute of [ 'health', 'initiative', 'stamina', 'agility', 'will' ] ) attributes.decrease( attribute, 1 );
        }
        else if( roleType == 'magical' ) {
          for( let attribute of [ 'health', 'stamina', 'agility' ] ) attributes.decrease( attribute, 2 );
        }
        break;
      case 2:
        if( roleType == 'melee' ) {
          attributes.increase( 'health', 1 );
          attributes.decrease( 'initiative', 1 );
        }
        else if( roleType == 'magical' ) {
          attributes.decrease( 'health', 1 );
          attributes.increase( 'initiative', 1 );
        }
        break;
      case 3:
        if( roleType == 'melee' ) {
          for( let attribute of [ 'health', 'stamina', 'agility' ] ) attributes.increase( attribute, 1 );
          attributes.decrease( 'will', 1 );
        }
        else if( roleType == 'ranged' ) {
          attributes.increase( 'initiative', 1 );
        }
        else if( roleType == 'magical' ) {
          for( let attribute of [ 'health', 'stamina', 'agility' ] ) attributes.decrease( attribute, 1 );
          attributes.increase( 'initiative', 2 );
          attributes.increase( 'will', 1 );
        }
        break;
      case 4:
        if( roleType == 'melee' ) {
          for( let attribute of [ 'health', 'stamina', 'agility' ] ) attributes.increase( attribute, 2 );
        }
        else if( roleType == 'ranged' ) {
          for( let attribute of [ 'health', 'initiative', 'stamina', 'agility', 'will' ] ) attributes.increase( attribute, 1 );
        }
        else if( roleType == 'magical' ) {
          for( let attribute of [ 'initiative', 'will' ] ) attributes.increase( attribute, 2 );
        }
        break;
      default:
        throw new Error( 'Invalid value for content.typeset.experience.level' );
    }

    // Combatividade

    /// De lutador
    Object.oAssign( combativeness.fighting, m.fighter );

    /// De canalizador
    if( combativeness.channeling ) Object.oAssign( combativeness.channeling, m.channeler );
  }

  // Superconstrutor
  m.Being.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Vinculatividade
  this.attacherType = 'humanoid';
}

/// Propriedades do construtor
Object.defineProperties( Humanoid, {
  // Iniciação de propriedades
  init: {
    value: function ( humanoid ) {
      // Chama 'init' ascendente
      m.Being.init( humanoid );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( humanoid instanceof Humanoid );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = humanoid.content.typeset;

      /// Cargo
      typeset.role = {};

      /// Experiência
      typeset.experience = {};

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = humanoid.content.stats.attributes;

      /// Aumenta valor atual de atributo segundo íntegro passado
      attributes.increase = function ( attribute, amount ) {
        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( attribute in this.current );
          m.oAssert( amount >= 0 );
          m.oAssert( Number.isInteger( amount ) );
        }

        // Atributos outros que a vida
        if( attribute != 'health' ) return this.current[attribute] = Math.min( this.current[attribute] + amount, 10 );

        // Vida
        amount = 1 + ( .05 * amount );
        return this.current[attribute] = Math.round( this.current[attribute] * amount );
      }

      /// Diminui valor atual de atributo segundo íntegro passado, até o valor mínimo de 1
      attributes.decrease = function ( attribute, amount ) {
        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( attribute in this.current );
          m.oAssert( amount >= 0 );
          m.oAssert( Number.isInteger( amount ) );
        }

        // Atributos outros que a vida
        if( attribute != 'health' ) return this.current[attribute] = Math.max( this.current[attribute] - amount, 1 );

        // Vida
        amount = 1 - ( .05 * amount );
        return this.current[attribute] = Math.max( Math.round( this.current[attribute] * amount ), 1 );
      }

      /// Aumenta valor atual de atributo, mas sem que ele ultrapasse seu valor base
      attributes.restore = function ( attribute, amount ) {
        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( attribute in this.current );
          m.oAssert( amount >= 0 );
          m.oAssert( Number.isInteger( amount ) );
        }

        // Retorna valor base do atributo caso valor atual seja igual a ele ou maior
        if( this.current[ attribute ] >= this.base[ attribute ] ) return this.base[ attribute ];

        // Retorna valor atual do atributo após o aumento
        return this.current[ attribute ] = Math.min( this.current[ attribute ] + amount, this.base[ attribute ] );
      }

      /// Diminui valor atual de atributo segundo íntegro passado, até o valor mínimo de 0
      attributes.reduce = function ( attribute, amount ) {
        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( attribute in this.current );
          m.oAssert( amount >= 0 );
          m.oAssert( Number.isInteger( amount ) );
        }

        // Retorna valor atual do atributo após a redução
        return this.current[ attribute ] = Math.max( this.current[ attribute ] - amount, 0 );
      }

      /// Redefine valor atual de atributo para seu valor base
      attributes.reset = function ( ...attributes ) {
        // Por padrão, aplica a função a todos os atributos atuais
        if( !attributes.length ) attributes = Object.keys( this.current.attributes );

        // Redefinição dos atributos alvos
        for( let attribute of attributes ) {
          if( m.gameWindow.developmentEnv ) m.oAssert( attribute in this.current );
          this.current[ attribute ] = this.base[ attribute ];
        }
      }

      // Atribuição de propriedades de 'content.stats.combativeness'
      let combativeness = humanoid.content.stats.combativeness;

      /// Habilidade de luta
      combativeness.fighting = {};
    }
  }
} );

/// Propriedades do protótipo
Humanoid.prototype = Object.create( m.Being.prototype, {
  // Construtor
  constructor: { value: Humanoid }
} );
