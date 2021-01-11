// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GnomeDiscipleWizard = function ( config ) {
  // Superconstrutor
  m.Gnome.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 2;
    arcana.enoth = +1;
    arcana.voth = +1;
    arcana.faoth = -1;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( GnomeDiscipleWizard, m.Gnome, {
  // Nome
  name: {
    value: 'gnome-disciple-wizard', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( GnomeDiscipleWizard.prototype.content, {
  // Título
  title: {
    value: 'Mago Discípulo', enumerable: true
  },
  // Imagem
  image: {
    value: 'card-front', enumerable: true
  },
  // Epígrafe
  epigraph: {
    value: 'Gnomos magos costumam ser polímatas. Muitos atuam como pedagogos, instruindo sobre o controle e o uso responsável da energia mágica.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( GnomeDiscipleWizard.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'wizard', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( GnomeDiscipleWizard.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'disciple', enumerable: true
  }
} );
