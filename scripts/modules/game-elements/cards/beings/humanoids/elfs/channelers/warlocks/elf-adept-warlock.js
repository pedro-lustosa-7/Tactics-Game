// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ElfAdeptWarlock = function ( config ) {
  // Superconstrutor
  m.Elf.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 2;
    arcana.voth = -2;
    arcana.faoth = -3;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( ElfAdeptWarlock, m.Elf, {
  // Nome
  name: {
    value: 'elf-adept-warlock', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( ElfAdeptWarlock.prototype.content, {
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
    value: 'Elfos entregues à bruxaria geralmente buscam melhor estudar e experienciar o astral. Por estigma ou alvedrio, muitos são eremitas, vivendo em sintonia cada vez maior com o Abismo.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( ElfAdeptWarlock.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'warlock', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( ElfAdeptWarlock.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'adept', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( ElfAdeptWarlock.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
