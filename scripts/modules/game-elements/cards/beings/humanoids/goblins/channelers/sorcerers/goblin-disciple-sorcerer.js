// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GoblinDiscipleSorcerer = function ( config ) {
  // Superconstrutor
  m.Goblin.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 1;
    arcana.enoth = -1;
    arcana.powth = 2;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( GoblinDiscipleSorcerer, m.Goblin, {
  // Nome
  name: {
    value: 'goblin-disciple-sorcerer', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( GoblinDiscipleSorcerer.prototype.content, {
  // Título
  title: {
    value: 'Feiticeiro Discípulo', enumerable: true
  },
  // Imagem
  image: {
    value: 'card-front', enumerable: true
  },
  // Epígrafe
  epigraph: {
    value: 'Goblines canalizadores costumam comandar sua malta. A mortalidade entre eles, porém, é elevada, pois apenas um punhado conquista espaço em alguma posição cobiçada.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( GoblinDiscipleSorcerer.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'sorcerer', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( GoblinDiscipleSorcerer.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'disciple', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( GoblinDiscipleSorcerer.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
