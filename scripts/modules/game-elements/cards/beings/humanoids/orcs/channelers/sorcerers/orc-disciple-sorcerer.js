// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OrcDiscipleSorcerer = function ( config ) {
  // Iniciação de propriedades
  OrcDiscipleSorcerer.init( this );

  // Superconstrutor
  m.Orc.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = +2;
    arcana.voth = -1;
    arcana.faoth = +2;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( OrcDiscipleSorcerer, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Orc.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof OrcDiscipleSorcerer );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'orc-disciple-sorcerer';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Feiticeiro Discípulo';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Orcas por padrão são servis aos homens, mas as com energia mágica são promovidas para xamãs, atuando, por extensão, como o alicerce moral e espiritual de sua tribo.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'sorcerer';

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
OrcDiscipleSorcerer.prototype = Object.create( m.Orc.prototype, {
  // Construtor
  constructor: { value: OrcDiscipleSorcerer }
} );
