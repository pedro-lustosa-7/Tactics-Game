// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanAdeptSorcerer = function ( config ) {
  // Iniciação de propriedades
  HumanAdeptSorcerer.init( this );

  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = -3;
    arcana.powth = 4;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( HumanAdeptSorcerer, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Human.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof HumanAdeptSorcerer );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'human-adept-sorcerer';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Feiticeiro Adepto';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Quando sem lugar no clero ou em academias arcanas, humanos que ainda assim conseguem desenvolver sua canalização são chamados de feiticeiros.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'sorcerer';

      // Atribuição de propriedades de 'content.typeset.experience'
      let experience = content.typeset.experience;

      /// Posição
      experience.status = 'adept';

      // Atribuição de propriedades de 'content.stats.combativeness'
      let combativeness = content.stats.combativeness;

      /// Habilidade de canalização
      combativeness.channeling = {};
    }
  }
} );

/// Propriedades do protótipo
HumanAdeptSorcerer.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: HumanAdeptSorcerer }
} );
