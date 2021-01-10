// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OgreNoviceWizard = function ( config ) {
  // Superconstrutor
  m.Ogre.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 1;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( OgreNoviceWizard, m.Ogre, {
  // Nome
  name: {
    value: 'ogre-novice-wizard', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( OgreNoviceWizard.prototype.content, {
  // Título
  title: {
    value: 'Mago Noviço', enumerable: true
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
Object.defineProperties( OgreNoviceWizard.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'wizard', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( OgreNoviceWizard.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'novice', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( OgreNoviceWizard.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
