// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanRookieSwordman = function ( config ) {
  // Iniciação de propriedades
  HumanRookieSwordman.init( this );

  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ meleeWeapons, rangedWeapons ] = [ this.content.stats.combativeness.fighting.weapons.melee, this.content.stats.combativeness.fighting.weapons.ranged ];

    // De lutador
    meleeWeapons.sword += 2;
    meleeWeapons.shield += 1;
  }
};

/// Propriedades do construtor
Object.defineProperties( HumanRookieSwordman, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Human.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof HumanRookieSwordman );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'human-rookie-swordman';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Espadeiro Recruta';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'A espada costuma ser um símbolo de prestígio em sociedades humanas.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'swordman';

      // Atribuição de propriedades de 'content.typeset.experience'
      let experience = content.typeset.experience;

      /// Posição
      experience.status = 'rookie';
    }
  }
} );

/// Propriedades do protótipo
HumanRookieSwordman.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: HumanRookieSwordman }
} );
