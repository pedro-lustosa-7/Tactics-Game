// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OrcDiscipleWarlock = function ( config ) {
  // Superconstrutor
  m.Orc.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = -2;
    arcana.voth = -1;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( OrcDiscipleWarlock, m.Orc, {
  // Nome
  name: {
    value: 'orc-disciple-warlock', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( OrcDiscipleWarlock.prototype.content, {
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
    value: 'São raros orques com conhecimento e ousadia para pactuarem com as trevas, mas os que o fazem costumam ser privilegiados por seus congêneres, infundindo fascínio e temor.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( OrcDiscipleWarlock.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'warlock', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( OrcDiscipleWarlock.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'disciple', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( OrcDiscipleWarlock.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
