// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanRookieSwordman = function ( config ) {
  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let fighting = this.content.stats.combativeness.fighting;

    // De lutador
    fighting.swords += 2;
    fighting.shields += 1;
  }
};

/// Propriedades do protótipo
Object.oCreate( HumanRookieSwordman, m.Human, {
  // Nome
  name: {
    value: 'human-rookie-swordman', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( HumanRookieSwordman.prototype.content, {
  // Título
  title: {
    value: 'Espadeiro Recruta', enumerable: true
  },
  // Imagem
  image: {
    value: 'card-front', enumerable: true
  },
  // Epígrafe
  epigraph: {
    value: 'A espada costuma ser um símbolo de prestígio em sociedades humanas.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( HumanRookieSwordman.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'swordman', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( HumanRookieSwordman.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'rookie', enumerable: true
  }
} );
