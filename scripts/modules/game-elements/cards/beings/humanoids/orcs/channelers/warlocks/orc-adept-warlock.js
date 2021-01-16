// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OrcAdeptWarlock = function ( config ) {
  // Iniciação de propriedades
  OrcAdeptWarlock.init( this );

  // Superconstrutor
  m.Orc.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = -3;
    arcana.voth = -2;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( OrcAdeptWarlock, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Orc.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof OrcAdeptWarlock );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'orc-adept-warlock';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Bruxo Adepto';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'São raros orques com conhecimento e ousadia para pactuarem com as trevas, mas os que o fazem costumam ser privilegiados por seus congêneres, infundindo fascínio e temor.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'warlock';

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
OrcAdeptWarlock.prototype = Object.create( m.Orc.prototype, {
  // Construtor
  constructor: { value: OrcAdeptWarlock }
} );
