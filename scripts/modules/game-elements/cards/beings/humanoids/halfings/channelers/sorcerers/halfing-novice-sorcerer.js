// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HalfingNoviceSorcerer = function ( config ) {
  // Superconstrutor
  m.Halfing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.powth = 1;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( HalfingNoviceSorcerer, m.Halfing, {
  // Nome
  name: {
    value: 'halfing-novice-sorcerer', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( HalfingNoviceSorcerer.prototype.content, {
  // Título
  title: {
    value: 'Feiticeiro Noviço', enumerable: true
  },
  // Imagem
  image: {
    value: 'card-front', enumerable: true
  },
  // Epígrafe
  epigraph: {
    value: 'A fragilidade de halfings leva muitas de suas vilas a integrarem seus canalizadores a um pelotão de powthês, prontos para defendê-la em embates arriscados demais para lanças e fundas.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( HalfingNoviceSorcerer.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'sorcerer', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( HalfingNoviceSorcerer.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'novice', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( HalfingNoviceSorcerer.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
