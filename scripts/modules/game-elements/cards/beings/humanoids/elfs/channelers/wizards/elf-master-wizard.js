// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ElfMasterWizard = function ( config ) {
  // Iniciação de propriedades
  ElfMasterWizard.init( this );

  // Superconstrutor
  m.Elf.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 4;
    arcana.enoth = -1;
    arcana.powth = 1;
    arcana.voth = +1;
    arcana.faoth = +1;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( ElfMasterWizard, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Elf.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof ElfMasterWizard );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'elf-master-wizard';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Mago Mestre';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Para elfos, o sucesso de um mago está no uso da magia em todas suas aplicações: da ostensividade a sutileza; do poder sob a matéria ao poder sob a mente.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'wizard';

      // Atribuição de propriedades de 'content.typeset.experience'
      let experience = content.typeset.experience;

      /// Posição
      experience.status = 'master';

      // Atribuição de propriedades de 'content.stats.combativeness'
      let combativeness = content.stats.combativeness;

      /// Habilidade de canalização
      combativeness.channeling = {};
    }
  }
} );

/// Propriedades do protótipo
ElfMasterWizard.prototype = Object.create( m.Elf.prototype, {
  // Construtor
  constructor: { value: ElfMasterWizard }
} );
