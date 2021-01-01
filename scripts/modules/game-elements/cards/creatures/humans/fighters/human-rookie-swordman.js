// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanRookieSwordman = function ( config ) {
  // Identificadores


  // Validação


  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor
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
  }
} );
