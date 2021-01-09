// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GoblinAdeptSorcerer = function ( config ) {
  // Superconstrutor
  m.Goblin.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let channeling = this.content.stats.combativeness.channeling;

    // De canalizador
    channeling.metoth += 1;
    channeling.enoth -= 1;
    channeling.powth += 3;
  }
};

/// Propriedades do protótipo
Object.oCreate( GoblinAdeptSorcerer, m.Goblin, {
  // Nome
  name: {
    value: 'goblin-adept-sorcerer', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( GoblinAdeptSorcerer.prototype.content, {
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
    value: 'Goblines canalizadores costumam comandar sua malta. A mortalidade entre eles, porém, é elevada, pois apenas um punhado conquista espaço em alguma posição cobiçada.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( GoblinAdeptSorcerer.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'sorcerer', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( GoblinAdeptSorcerer.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'adept', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( GoblinAdeptSorcerer.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
