// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ElfMasterTheurgist = function ( config ) {
  // Superconstrutor
  m.Elf.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = +4;
    arcana.powth = 4;
    arcana.voth = +2;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( ElfMasterTheurgist, m.Elf, {
  // Nome
  name: {
    value: 'elf-master-theurgist', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( ElfMasterTheurgist.prototype.content, {
  // Título
  title: {
    value: 'Teurgo Mestre', enumerable: true
  },
  // Imagem
  image: {
    value: 'card-front', enumerable: true
  },
  // Epígrafe
  epigraph: {
    value: 'Elfos teurgos comungam, sobretudo, com a natureza, e zelam por seu ambiente comunitário. Para manterem sua harmônia, tendem a repelir qualquer intrusão, muitas vezes letalmente.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( ElfMasterTheurgist.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'theurgist', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( ElfMasterTheurgist.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'master', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( ElfMasterTheurgist.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
