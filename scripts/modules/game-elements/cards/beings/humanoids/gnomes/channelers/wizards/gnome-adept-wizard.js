// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GnomeAdeptWizard = function ( config ) {
  // Superconstrutor
  m.Gnome.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 3;
    arcana.enoth = +2;
    arcana.voth = +1;
    arcana.faoth = -2;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( GnomeAdeptWizard, m.Gnome, {
  // Nome
  name: {
    value: 'gnome-adept-wizard', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( GnomeAdeptWizard.prototype.content, {
  // Título
  title: {
    value: 'Mago Adepto', enumerable: true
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
Object.defineProperties( GnomeAdeptWizard.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'wizard', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( GnomeAdeptWizard.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'adept', enumerable: true
  }
} );
