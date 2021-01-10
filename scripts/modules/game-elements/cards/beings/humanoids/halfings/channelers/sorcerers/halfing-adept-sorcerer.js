// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HalfingAdeptSorcerer = function ( config ) {
  // Superconstrutor
  m.Halfing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.powth = 3;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( HalfingAdeptSorcerer, m.Halfing, {
  // Nome
  name: {
    value: 'halfing-adept-sorcerer', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( HalfingAdeptSorcerer.prototype.content, {
  // Título
  title: {
    value: 'Feiticeiro Adepto', enumerable: true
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
Object.defineProperties( HalfingAdeptSorcerer.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'sorcerer', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( HalfingAdeptSorcerer.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'adept', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( HalfingAdeptSorcerer.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
