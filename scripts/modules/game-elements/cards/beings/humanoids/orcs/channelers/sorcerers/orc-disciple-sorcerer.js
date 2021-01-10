// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OrcDiscipleSorcerer = function ( config ) {
  // Superconstrutor
  m.Orc.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = +2;
    arcana.voth = -1;
    arcana.faoth = +2;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( OrcDiscipleSorcerer, m.Orc, {
  // Nome
  name: {
    value: 'orc-disciple-sorcerer', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( OrcDiscipleSorcerer.prototype.content, {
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
    value: 'Orcas por padrão são servis aos homens, mas as com energia mágica são promovidas para xamãs, atuando, por extensão, como o alicerce moral e espiritual de sua tribo.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( OrcDiscipleSorcerer.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'sorcerer', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( OrcDiscipleSorcerer.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'disciple', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( OrcDiscipleSorcerer.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
