// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GnomeNoviceTheurgist = function ( config ) {
  // Superconstrutor
  m.Gnome.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 1;
    arcana.voth = +2;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( GnomeNoviceTheurgist, m.Gnome, {
  // Nome
  name: {
    value: 'gnome-novice-theurgist', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( GnomeNoviceTheurgist.prototype.content, {
  // Título
  title: {
    value: 'Teurgo Noviço', enumerable: true
  },
  // Imagem
  image: {
    value: 'card-front', enumerable: true
  },
  // Epígrafe
  epigraph: {
    value: 'Reza a lenda que a energia mágica de gnomos é uma dádiva de Celéstia. A seus teurgos cabe intermediar relações com entes celestiais, na expectativa de que ela nunca deixe de verter.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( GnomeNoviceTheurgist.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'theurgist', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( GnomeNoviceTheurgist.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'novice', enumerable: true
  }
} );
