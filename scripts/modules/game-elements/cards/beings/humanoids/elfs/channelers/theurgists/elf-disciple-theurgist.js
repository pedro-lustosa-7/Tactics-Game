// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ElfDiscipleTheurgist = function ( config ) {
  // Superconstrutor
  m.Elf.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = +3;
    arcana.powth = 2;
    arcana.voth = +1;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( ElfDiscipleTheurgist, m.Elf, {
  // Nome
  name: {
    value: 'elf-disciple-theurgist', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( ElfDiscipleTheurgist.prototype.content, {
  // Título
  title: {
    value: 'Teurgo Discípulo', enumerable: true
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
Object.defineProperties( ElfDiscipleTheurgist.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'theurgist', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( ElfDiscipleTheurgist.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'disciple', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( ElfDiscipleTheurgist.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
