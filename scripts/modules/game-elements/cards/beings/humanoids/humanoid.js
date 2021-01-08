// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Humanoid = function ( config ) {
  // Identificadores
  var [ content, typeset, stats, attributes ] = [ this.content, this.content.typeset, this.content.stats, this.content.stats.attributes ];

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
          default:
            throw new Error( 'Invalid value for content.typeset.role.name' );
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
          default:
            throw new Error( 'Invalid value for content.typeset.experience.status' );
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
    Object.assign( combativeness.fighting, m.fighter );

    /// De canalizador
    if( combativeness.channeling ) Object.assign( combativeness.channeling, m.channeler );
  }

  // Superconstrutor
  m.Being.call( this, config );
}

/// Propriedades do protótipo
Object.oCreate( Humanoid, m.Being );

/// Propriedades de 'content.typeset'
Object.defineProperties( Humanoid.prototype.content.typeset, {
  // Cargo
  role: {
    value: {}, writable: true, enumerable: true
  },
  // Experiência
  experience: {
    value: {}, writable: true, enumerable: true
  }
} );

/// Propriedades de 'content.stats.attributes'
Object.defineProperties( Humanoid.prototype.content.stats.attributes, {
  // Aumenta valor atual de atributo íntegro passado
  increase: {
    value: function ( attribute, amount ) {
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( attribute in this.current, 'Argument "attribute" must name an attribute that exists in target.' );
        m.oAssert( amount >= 0, 'Argument "amount" cannot be lesser than 0.' );
        m.oAssert( Number.isInteger( amount ), 'Argument "amount" must be an integer.' );
      }

      if( attribute != 'health' ) return this.current[attribute] = Math.min( this.current[attribute] + amount, 10 );

      amount = 1 + ( .05 * amount );
      return this.current[attribute] = Math.round( this.current[attribute] * amount );
    },
    enumerable: true
  },
  // Diminui valor atual de atributo segundo íntegro passado, até o valor mínimo de 1
  decrease: {
    value: function ( attribute, amount ) {
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( attribute in this.current, 'Argument "attribute" must name an attribute that exists in target.' );
        m.oAssert( amount >= 0, 'Argument "amount" cannot be lesser than 0.' );
        m.oAssert( Number.isInteger( amount ), 'Argument "amount" must be an integer.' );
      }

      if( attribute != 'health' ) return this.current[attribute] = Math.max( this.current[attribute] - amount, 1 );

      amount = 1 - ( .05 * amount );
      return this.current[attribute] = Math.max( Math.round( this.current[attribute] * amount ), 1 );
    },
    enumerable: true
  },
  // Aumenta valor atual de atributo, mas sem que ele ultrapasse seu valor base
  restore: {
    value: function ( attribute, amount ) {
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( attribute in this.current, 'Argument "attribute" must name an attribute that exists in target.' );
        m.oAssert( amount >= 0, 'Argument "amount" cannot be lesser than 0.' );
        m.oAssert( Number.isInteger( amount ), 'Argument "amount" must be an integer.' );
      }

      if( this.current[ attribute ] >= this.base[ attribute ] ) return this.base[ attribute ];

      return this.current[ attribute ] = Math.min( this.current[ attribute ] + amount, this.base[ attribute ] );
    },
    enumerable: true
  },
  // Diminui valor atual de atributo segundo íntegro passado, até o valor mínimo de 0
  reduce: {
    value: function ( attribute, amount ) {
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( attribute in this.current, 'Argument "attribute" must name an attribute that exists in target.' );
        m.oAssert( amount >= 0, 'Argument "amount" cannot be lesser than 0.' );
        m.oAssert( Number.isInteger( amount ), 'Argument "amount" must be an integer.' );
      }

      return this.current[ attribute ] = Math.max( this.current[ attribute ] - amount, this.base[ attribute ] );
    },
    enumerable: true
  },
  // Redefine valor atual de atributo para seu valor base
  reset: {
    value: function ( ...attributes ) {
      if( !attributes.length ) attributes = Object.keys( this.current.attributes );

      for( let attribute of attributes ) {
        if( m.gameWindow.developmentEnv ) m.oAssert( attribute in this.current, 'All attributes must name an attribute that exists in target.' );
        this.current[ attribute ] = this.base[ attribute ];
      }
    },
    enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( Humanoid.prototype.content.stats.combativeness, {
  // Habilidade de luta
  fighting: {
    value: {}, writable: true, enumerable: true
  }
} );
