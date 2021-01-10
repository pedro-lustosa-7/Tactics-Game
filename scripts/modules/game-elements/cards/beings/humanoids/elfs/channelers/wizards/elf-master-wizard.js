// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ElfMasterWizard = function ( config ) {
  // Superconstrutor
  m.Elf.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.metoth = 4;
    arcana.enoth = -1;
    arcana.powth = 1;
    arcana.voth = +1;
    arcana.faoth = +1;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( ElfMasterWizard, m.Elf, {
  // Nome
  name: {
    value: 'elf-master-wizard', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( ElfMasterWizard.prototype.content, {
  // Título
  title: {
    value: 'Mago Mestre', enumerable: true
  },
  // Imagem
  image: {
    value: 'card-front', enumerable: true
  },
  // Epígrafe
  epigraph: {
    value: 'Para elfos, o sucesso de um mago está no uso da magia em todas suas aplicações: da ostensividade a sutileza; do poder sob a matéria ao poder sob a mente.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( ElfMasterWizard.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'wizard', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( ElfMasterWizard.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'master', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( ElfMasterWizard.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
