// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GnomeAdeptTheurgist = function ( config ) {
  // Superconstrutor
  m.Gnome.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 2;
    arcana.voth = +4;
    arcana.faoth = +1;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( GnomeAdeptTheurgist, m.Gnome, {
  // Nome
  name: {
    value: 'gnome-adept-theurgist', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( GnomeAdeptTheurgist.prototype.content, {
  // Título
  title: {
    value: 'Teurgo Adepto', enumerable: true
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
Object.defineProperties( GnomeAdeptTheurgist.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'theurgist', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( GnomeAdeptTheurgist.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'adept', enumerable: true
  }
} );
