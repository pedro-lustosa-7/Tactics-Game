// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HalfingMasterSorcerer = function ( config ) {
  // Superconstrutor
  m.Halfing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.powth = 4;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( HalfingMasterSorcerer, m.Halfing, {
  // Nome
  name: {
    value: 'halfing-master-sorcerer', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( HalfingMasterSorcerer.prototype.content, {
  // Título
  title: {
    value: 'Feiticeiro Mestre', enumerable: true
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
Object.defineProperties( HalfingMasterSorcerer.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'sorcerer', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( HalfingMasterSorcerer.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'master', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( HalfingMasterSorcerer.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
