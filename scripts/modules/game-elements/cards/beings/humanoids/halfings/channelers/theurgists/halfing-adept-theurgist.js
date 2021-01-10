// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HalfingAdeptTheurgist = function ( config ) {
  // Superconstrutor
  m.Halfing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 3;
    arcana.faoth = +4;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( HalfingAdeptTheurgist, m.Halfing, {
  // Nome
  name: {
    value: 'halfing-adept-theurgist', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( HalfingAdeptTheurgist.prototype.content, {
  // Título
  title: {
    value: 'Teurgo Adepto', enumerable: true
  },
  // Imagem
  image: {
    value: 'card-front', enumerable: true
  },
  // Epígrafe
  epigraph: {
    value: 'Em vilas halfings, teurgos atuam como sábios e oráculos. Encarregam-se de lançar votos de prosperidade, e de aconselhar seu povo ante a presença de maus augúrios.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( HalfingAdeptTheurgist.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'theurgist', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( HalfingAdeptTheurgist.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'adept', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( HalfingAdeptTheurgist.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
