// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameManeuver = function ( config = {} ) {
  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( this.name && typeof this.name == 'string' && this.name.startsWith( 'maneuver-' ) );
    m.oAssert( !config.modifier || config.modifier >= -5 && config.modifier <= 5 );
    m.oAssert( !config.recovery || config.recovery >= 0 && config.recovery <= 5 );
  }

  // Itera por modificador e recuperação
  for( let property of [ 'modifier', 'recovery' ] ) {
    // Atribui à manobra valor passado da propriedade alvo
    this[ property ] = config[ property ] ?? this[ property ];

    // Adiciona propriedade alvo ao objeto de alterações
    this.changes[ property ] = [];
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GameManeuver.init = function ( maneuver ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( maneuver instanceof GameManeuver );

    // Atribuição de propriedades iniciais

    /// Nome
    maneuver.name = '';

    /// Modificador
    maneuver.modifier = 0;

    /// Recuperação
    maneuver.recovery = 0;

    /// Para registro de mudanças na manobra
    maneuver.changes = {};

    /// Adiciona a uma estatística da manobra um modificador
    maneuver.applyModifier = function ( statName, amount, modifierName ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( [ statName, modifierName ].every( value => value && typeof value == 'string' ) );
        m.oAssert( statName.split( '-' ).reduce( ( accumulator, current ) => accumulator = accumulator[ current ], this.changes ) );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Identificadores
      var statPath = statName.split( '-' ),
          firstKeys = statPath.slice( 0, -1 ),
          lastKey = statPath.slice( -1 ).pop(),
          statHeading = firstKeys.reduce( ( accumulator, current ) => accumulator = accumulator[ current ], this ),
          modifiersArray = statPath.reduce( ( accumulator, current ) => accumulator = accumulator[ current ], this.changes ),
          currentModifierIndex = modifiersArray.findIndex( modifierObject => modifierObject.name == modifierName );

      // Caso modificador passado já exista, remove o antigo
      if( currentModifierIndex != -1 ) this.dropModifier( statName, modifierName );

      // Caso estatística alvo seja o alcance, realiza alteração adaptada
      if( statName == 'range' ) statHeading[ lastKey ] = this.range.replace( /\d/g, '' ) + ( Number( this.range.replace( /\D/g, '' ) ) + amount )

      // Do contrário, realiza alteração padrão
      else statHeading[ lastKey ] += amount;

      // Adiciona modificador passado à manobra
      modifiersArray.push( { name: modifierName, value: amount } );

      // Retorna manobra
      return this;
    }

    /// Remove de uma estatística da manobra um modificador
    maneuver.dropModifier = function ( statName, modifierName ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( [ statName, modifierName ].every( value => value && typeof value == 'string' ) );
        m.oAssert( statName.split( '-' ).reduce( ( accumulator, current ) => accumulator = accumulator[ current ], this.changes ) );
      }

      // Identificadores
      var statPath = statName.split( '-' ),
          firstKeys = statPath.slice( 0, -1 ),
          lastKey = statPath.slice( -1 ).pop(),
          statHeading = firstKeys.reduce( ( accumulator, current ) => accumulator = accumulator[ current ], this ),
          modifiersArray = statPath.reduce( ( accumulator, current ) => accumulator = accumulator[ current ], this.changes ),
          currentModifierIndex = modifiersArray.findIndex( modifierObject => modifierObject.name == modifierName ),
          amount = modifiersArray[ currentModifierIndex ]?.value ?? 0;

      // Caso modificador passado não exista, encerra função
      if( currentModifierIndex == -1 ) return this;

      // Caso estatística alvo seja o alcance, realiza alteração adaptada
      if( statName == 'range' ) statHeading[ lastKey ] = this.range.replace( /\d/g, '' ) + ( Number( this.range.replace( /\D/g, '' ) ) - amount )

      // Do contrário, realiza alteração padrão
      else statHeading[ lastKey ] -= amount;

      // Remove modificador passado da manobra
      modifiersArray.splice( currentModifierIndex, 1 );

      // Retorna manobra
      return this;
    }
  }
}
