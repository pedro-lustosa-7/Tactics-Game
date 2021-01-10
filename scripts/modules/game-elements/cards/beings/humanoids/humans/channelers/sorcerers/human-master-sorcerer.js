// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanMasterSorcerer = function ( config ) {
  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = -4;
    arcana.powth = 5;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( HumanMasterSorcerer, m.Human, {
  // Nome
  name: {
    value: 'human-master-sorcerer', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( HumanMasterSorcerer.prototype.content, {
  // Título
  title: {
    value: 'Feiticeiro Mestre', enumerable: true
  },
  // Imagem
  image: {
    value: 'card-front', enumerable: true
  },
  // Epígrafe
  epigraph: {
    value: 'Quando sem lugar no clero ou em academias arcanas, humanos que ainda assim conseguem desenvolver sua canalização costumam se tornar feiticeiros.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( HumanMasterSorcerer.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'sorcerer', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( HumanMasterSorcerer.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'master', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( HumanMasterSorcerer.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
