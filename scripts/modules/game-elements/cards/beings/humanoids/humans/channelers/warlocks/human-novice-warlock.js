// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanNoviceWarlock = function ( config ) {
  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.voth = -2;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( HumanNoviceWarlock, m.Human, {
  // Nome
  name: {
    value: 'human-novice-warlock', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( HumanNoviceWarlock.prototype.content, {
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
    value: 'Promessas de riqueza e poder levam muitos humanos a arriscarem pactos com entidades trevosas, ainda que sua sociedade costume executar quem encontra praticando bruxaria.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( HumanNoviceWarlock.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'warlock', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( HumanNoviceWarlock.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'novice', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( HumanNoviceWarlock.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
