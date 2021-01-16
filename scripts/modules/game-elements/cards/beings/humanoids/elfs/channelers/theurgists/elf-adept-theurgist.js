// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ElfAdeptTheurgist = function ( config ) {
  // Iniciação de propriedades
  ElfAdeptTheurgist.init( this );

  // Superconstrutor
  m.Elf.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = +4;
    arcana.powth = 3;
    arcana.voth = +1;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( ElfAdeptTheurgist, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Elf.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof ElfAdeptTheurgist );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'elf-adept-theurgist';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Teurgo Adepto';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Elfos teurgos comungam, sobretudo, com a natureza, e zelam por seu ambiente comunitário. Para manterem sua harmônia, tendem a repelir qualquer intrusão, muitas vezes letalmente.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'theurgist';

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
ElfAdeptTheurgist.prototype = Object.create( m.Elf.prototype, {
  // Construtor
  constructor: { value: ElfAdeptTheurgist }
} );
