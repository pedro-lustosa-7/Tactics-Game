// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ElfDiscipleWarlock = function ( config ) {
  // Iniciação de propriedades
  ElfDiscipleWarlock.init( this );

  // Superconstrutor
  m.Elf.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 2;
    arcana.voth = -1;
    arcana.faoth = -2;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( ElfDiscipleWarlock, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Elf.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof ElfDiscipleWarlock );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'elf-disciple-warlock';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Bruxo Discípulo';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Elfos entregues à bruxaria geralmente buscam melhor estudar e experienciar o astral. Por estigma ou alvedrio, muitos são eremitas, vivendo em sintonia cada vez maior com o Abismo.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'warlock';

      // Atribuição de propriedades de 'content.typeset.experience'
      let experience = content.typeset.experience;

      /// Posição
      experience.status = 'disciple';

      // Atribuição de propriedades de 'content.stats.combativeness'
      let combativeness = content.stats.combativeness;

      /// Habilidade de canalização
      combativeness.channeling = {};
    }
  }
} );

/// Propriedades do protótipo
ElfDiscipleWarlock.prototype = Object.create( m.Elf.prototype, {
  // Construtor
  constructor: { value: ElfDiscipleWarlock }
} );
