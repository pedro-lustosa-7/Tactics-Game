// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OgreDiscipleWizard = function ( config ) {
  // Superconstrutor
  m.Ogre.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 2;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( OgreDiscipleWizard, m.Ogre, {
  // Nome
  name: {
    value: 'ogre-disciple-wizard', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( OgreDiscipleWizard.prototype.content, {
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
    value: 'Por superstição, ogros costumam proibir a prática de magia em sua sociedade. Todavia, eles permitem que alguns desenvolvam sua energia mágica para que atuem como o antídoto desse veneno.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( OgreDiscipleWizard.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'wizard', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( OgreDiscipleWizard.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'disciple', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( OgreDiscipleWizard.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
