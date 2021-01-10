// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanNoviceSorcerer = function ( config ) {
  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = -1;
    arcana.powth = 2;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( HumanNoviceSorcerer, m.Human, {
  // Nome
  name: {
    value: 'human-novice-sorcerer', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( HumanNoviceSorcerer.prototype.content, {
  // Título
  title: {
    value: 'Feiticeiro Noviço', enumerable: true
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
Object.defineProperties( HumanNoviceSorcerer.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'sorcerer', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( HumanNoviceSorcerer.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'novice', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( HumanNoviceSorcerer.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
