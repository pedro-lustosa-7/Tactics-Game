// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OrcAdeptWarlock = function ( config ) {
  // Superconstrutor
  m.Orc.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = -3;
    arcana.voth = -2;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( OrcAdeptWarlock, m.Orc, {
  // Nome
  name: {
    value: 'orc-adept-warlock', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( OrcAdeptWarlock.prototype.content, {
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
    value: 'São raros orques com conhecimento e ousadia para pactuarem com as trevas, mas os que o fazem costumam ser privilegiados por seus congêneres, infundindo fascínio e temor.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( OrcAdeptWarlock.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'warlock', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( OrcAdeptWarlock.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'adept', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( OrcAdeptWarlock.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
