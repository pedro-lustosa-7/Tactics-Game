// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanAdeptWarlock = function ( config ) {
  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 1;
    arcana.powth = 2;
    arcana.voth = -3;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( HumanAdeptWarlock, m.Human, {
  // Nome
  name: {
    value: 'human-adept-warlock', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( HumanAdeptWarlock.prototype.content, {
  // Título
  title: {
    value: 'Bruxo Adepto', enumerable: true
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
Object.defineProperties( HumanAdeptWarlock.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'warlock', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( HumanAdeptWarlock.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'adept', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( HumanAdeptWarlock.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
