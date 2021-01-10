// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OrcMasterWarlock = function ( config ) {
  // Superconstrutor
  m.Orc.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = -4;
    arcana.voth = -3;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( OrcMasterWarlock, m.Orc, {
  // Nome
  name: {
    value: 'orc-master-warlock', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( OrcMasterWarlock.prototype.content, {
  // Título
  title: {
    value: 'Bruxo Mestre', enumerable: true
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
Object.defineProperties( OrcMasterWarlock.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'warlock', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( OrcMasterWarlock.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'master', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( OrcMasterWarlock.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
