// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GnomeMasterWarlock = function ( config ) {
  // Iniciação de propriedades
  GnomeMasterWarlock.init( this );

  // Superconstrutor
  m.Gnome.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = -2;
    arcana.voth = -5;
    arcana.faoth = -2;

    channeling.init();
  }
};

/// Propriedades do construtor
Object.defineProperties( GnomeMasterWarlock, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Gnome.init( creature );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( creature instanceof GnomeMasterWarlock );

      // Atribuição de propriedades iniciais

      /// Nome
      creature.name = 'gnome-master-warlock';

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Título
      content.title = 'Bruxo Mestre';

      /// Imagem
      content.image = 'card-front';

      /// Epígrafe
      content.epigraph = 'Nenhum gnomo precisa de pactos para canalizar. Seus bruxos, pois, são os com aval para submissão de entes abissais, a fim de usá-los para o bem comum de sua sociedade.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'warlock';

      // Atribuição de propriedades de 'content.typeset.experience'
      let experience = content.typeset.experience;

      /// Posição
      experience.status = 'master';
    }
  }
} );

/// Propriedades do protótipo
GnomeMasterWarlock.prototype = Object.create( m.Gnome.prototype, {
  // Construtor
  constructor: { value: GnomeMasterWarlock }
} );
