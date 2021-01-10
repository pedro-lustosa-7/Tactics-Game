// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanDiscipleSorcerer = function ( config ) {
  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = -2;
    arcana.powth = 3;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( HumanDiscipleSorcerer, m.Human, {
  // Nome
  name: {
    value: 'human-disciple-sorcerer', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( HumanDiscipleSorcerer.prototype.content, {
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
    value: 'Quando sem lugar no clero ou em academias arcanas, humanos que ainda assim conseguem desenvolver sua canalização costumam se tornar feiticeiros.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( HumanDiscipleSorcerer.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'sorcerer', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( HumanDiscipleSorcerer.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'disciple', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( HumanDiscipleSorcerer.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
