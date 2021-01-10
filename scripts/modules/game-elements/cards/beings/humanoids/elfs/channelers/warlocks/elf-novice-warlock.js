// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ElfNoviceWarlock = function ( config ) {
  // Superconstrutor
  m.Elf.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 1;
    arcana.voth = -1;
    arcana.faoth = -1;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( ElfNoviceWarlock, m.Elf, {
  // Nome
  name: {
    value: 'elf-novice-warlock', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( ElfNoviceWarlock.prototype.content, {
  // Título
  title: {
    value: 'Bruxo Noviço', enumerable: true
  },
  // Imagem
  image: {
    value: 'card-front', enumerable: true
  },
  // Epígrafe
  epigraph: {
    value: 'Elfos entregues à bruxaria geralmente buscam melhor estudar e experienciar o astral. Por estigma ou alvedrio, muitos são eremitas, vivendo em sintonia cada vez maior com o Abismo.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( ElfNoviceWarlock.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'warlock', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( ElfNoviceWarlock.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'novice', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( ElfNoviceWarlock.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
