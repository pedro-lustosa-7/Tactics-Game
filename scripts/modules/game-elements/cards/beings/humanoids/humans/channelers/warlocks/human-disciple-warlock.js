// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanDiscipleWarlock = function ( config ) {
  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let channeling = this.content.stats.combativeness.channeling;

    // De canalizador
    channeling.powth += 1;
    channeling.voth -= 3;
  }
};

/// Propriedades do protótipo
Object.oCreate( HumanDiscipleWarlock, m.Human, {
  // Nome
  name: {
    value: 'human-disciple-warlock', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( HumanDiscipleWarlock.prototype.content, {
  // Título
  title: {
    value: 'Bruxo Discípulo', enumerable: true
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
Object.defineProperties( HumanDiscipleWarlock.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'warlock', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( HumanDiscipleWarlock.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'disciple', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( HumanDiscipleWarlock.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
