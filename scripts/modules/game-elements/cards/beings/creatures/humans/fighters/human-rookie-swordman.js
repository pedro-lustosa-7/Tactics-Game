// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanRookieSwordman = function ( config ) {
  // Identificadores


  // Validação


  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Tipagem
  { let typeset = this.content.typeset;

    typeset.rarity = m.rookie.rarity;
  }

  //// Estatísticas
  { let [ stats, fighting ] = [ this.content.stats, this.content.stats.fighting ];

    // De lutador
    fighting.swords += 2;
    fighting.shields += 1;
  }
};

/// Propriedades do protótipo
HumanRookieSwordman.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: {
    value: HumanRookieSwordman, enumerable: true
  },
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
