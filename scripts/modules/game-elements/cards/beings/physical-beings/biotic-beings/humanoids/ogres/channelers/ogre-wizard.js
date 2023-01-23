// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OgreWizard = function ( config = {} ) {
  // Iniciação de propriedades
  OgreWizard.init( this );

  // Identificadores
  var { level = 2 } = config,
      { content, content: { typeset, typeset: { role, experience }, stats, stats: { combativeness: { channeling } } } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 1, 2, 3, 4 ].includes( level ) );

  // Configurações pré-superconstrutor

  /// Experiência

  //// Categoria
  experience.grade = ( function () {
    switch( level ) {
      case 1:
        return 'novice';
      case 2:
        return 'disciple';
      case 3:
        return 'adept';
      case 4:
        return 'master';
    }
  } )();

  //// Nível
  experience.level = level;

  /// Nome
  this.name = `${ typeset.race }-${ experience.grade }-${ role.name }`;

  // Superconstrutor
  m.Ogre.call( this, config );

  // Configurações pós-superconstrutor

  /// Combatividade
  switch( experience.level ) {
    // Nível 1
    case 1:
      // Equipamentos

      /// Berrante
      this.equip( new m.ImplementHorn( { size: 'large' } ) );

      // Habilidades de canalização

      /// Metoth
      channeling.paths.metoth.skill = 1;

      // Encerra operação
      break;
    // Nível 2
    case 2:
      // Equipamentos

      /// Berrante
      this.equip( new m.ImplementHorn( { size: 'large' } ) );

      // Habilidades de canalização

      /// Metoth
      channeling.paths.metoth.skill = 2;

      // Encerra operação
      break;
    // Nível 3
    case 3:
      // Equipamentos

      /// Berrante
      this.equip( new m.ImplementHorn( { size: 'large' } ) );

      // Habilidades de canalização

      /// Metoth
      channeling.paths.metoth.skill = 3;

      // Encerra operação
      break;
    // Nível 4
    case 4:
      // Equipamentos

      /// Berrante
      this.equip( new m.ImplementHorn( { size: 'large' } ) );

      // Habilidades de canalização

      /// Metoth
      channeling.paths.metoth.skill = 4;
  }

  /// Definição de configurações finais de canalização
  m.mixinChanneling.close( this );
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  OgreWizard.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Ogre.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof OgreWizard );

    // Atribuição de propriedades de 'content.typeset.role'
    let role = creature.content.typeset.role;

    /// Nome
    role.name = 'wizard';

    // Atribuição de propriedades de 'content.stats.combativeness'
    let combativeness = creature.content.stats.combativeness;

    /// Habilidade de canalização
    combativeness.channeling = {};
  }

  // Ordem inicial das variações desta carta na grade
  OgreWizard.gridOrder = m.data.cards.creatures.push( OgreWizard ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
OgreWizard.prototype = Object.create( m.Ogre.prototype, {
  // Construtor
  constructor: { value: OgreWizard }
} );
