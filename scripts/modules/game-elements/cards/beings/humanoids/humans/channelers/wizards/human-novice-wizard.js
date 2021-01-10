// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanNoviceWizard = function ( config ) {
  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 3;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( HumanNoviceWizard, m.Human, {
  // Nome
  name: {
    value: 'human-novice-wizard', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( HumanNoviceWizard.prototype.content, {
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
    value: 'Poucos são os que atendem aos requisitos para ingressar em academias arcanas, geralmente regulamentadas pelo clero. Mas não se poupam recursos para que estes adestrem sua energia mágica.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( HumanNoviceWizard.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'wizard', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( HumanNoviceWizard.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'novice', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( HumanNoviceWizard.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
