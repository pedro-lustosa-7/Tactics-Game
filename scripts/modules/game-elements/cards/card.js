// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Card = function ( config ) {
  // Identificadores


  // Validação


  // Superconstrutor
  PIXI.Container.call( this );

  // Atribuição de propriedades


}

// Propriedades do protótipo
Card.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: {
    value: Card, enumerable: true
  },
  // Nome
  name: {
    value: '', writable: true, enumerable: true
  },
  // Conteúdo
  content: {
    value: {}, writable: true, enumerable: true
  },
  // Valor
  worthiness: {
    value: 0, writable: true, enumerable: true
  },
  // Agência
  agency: {
    value: {}, writable: true, enumerable: true
  },
  // Atividade
  activity: {
    value: '', writable: true, enumerable: true
  },
  // Habilitação
  enablement: {
    value: '', writable: true, enumerable: true
  },
  // Removibilidade
  removability: {
    value: '', writable: true, enumerable: true
  },
  // Vinculatividade
  attachability: {
    value: '', writable: true, enumerable: true
  },
  // Cumulatividade
  cumulativity: {
    value: '', writable: true, enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( Card.prototype.content, {
  // Título
  title: {
    value: '', writable: true, enumerable: true
  },
  // Imagem
  image: {
    value: undefined, writable: true, enumerable: true
  },
  // Tipificação
  typification: {
    value: {}, writable: true, enumerable: true
  },
  // Estatísticas
  stats: {
    value: {}, writable: true, enumerable: true
  },
  // Descrição
  description: {
    value: '', writable: true, enumerable: true
  },
  // Epígrafe
  epigraph: {
    value: '', writable: true, enumerable: true
  }
} );
