// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GnomeNoviceWarlock = function ( config ) {
  // Superconstrutor
  m.Gnome.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = -1;
    arcana.voth = -2;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( GnomeNoviceWarlock, m.Gnome, {
  // Nome
  name: {
    value: 'gnome-novice-warlock', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( GnomeNoviceWarlock.prototype.content, {
  // Título
  title: {
    value: 'Bruxo Noviço', enumerable: true
  },
  // Imagem
  image: {
    value: 'card-front', enumerable: true
  },
  // Epígrafe
  epigraph: {
    value: 'Nenhum gnomo precisa de pactos para canalizar. Seus bruxos, pois, são os com aval para submissão de entes abissais, a fim de usá-los para o bem comum de sua sociedade.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( GnomeNoviceWarlock.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'warlock', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( GnomeNoviceWarlock.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'novice', enumerable: true
  }
} );
