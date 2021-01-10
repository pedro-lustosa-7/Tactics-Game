// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OrcAdeptSorcerer = function ( config ) {
  // Superconstrutor
  m.Orc.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = +3;
    arcana.voth = -1;
    arcana.faoth = +3;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( OrcAdeptSorcerer, m.Orc, {
  // Nome
  name: {
    value: 'orc-adept-sorcerer', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( OrcAdeptSorcerer.prototype.content, {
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
    value: 'Orcas por padrão são servis aos homens, mas as com energia mágica são promovidas para xamãs, atuando, por extensão, como o alicerce moral e espiritual de sua tribo.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( OrcAdeptSorcerer.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'sorcerer', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( OrcAdeptSorcerer.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'adept', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( OrcAdeptSorcerer.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
