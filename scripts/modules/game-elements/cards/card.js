// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Card = function ( config ) {
  // Identificadores
  var [ cardWidth, cardHeight ] = [ config.cardWidth, config.cardHeight ];

  // Validação


  // Superconstrutor
  PIXI.Container.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Geral
  this.interactive = true;
  this.cursor = 'pointer';

  /// Corpo

  //// Frente
  { let [ front, heading, footer ] = [ this.body.front, this.body.front.heading, this.body.front.footer ];

    // Plano de fundo da frente
    if( typeof front.background == 'function' ) front.background = front.background( this );

    // Configurações do cabeçalho e do rodapé
    for( let section of [ heading, footer ] ) {
      // Geração do texto
      section.content = new PIXI.BitmapText( section == heading ? this.content.title : this.content.subtitle, front.textStyle );

      // Inserção do texto
      section.addChild( section.content );

      // Plano de fundo
      section.beginFill( 0xFFFFFF );
      section.drawRect( 0, 0, cardWidth, section.content.height + 2 );
      section.endFill();

      // Posicionamento do texto
      section.content.position.set( section.width * .5 - section.content.width * .5, section.height * .5 - section.content.height * .5 );
    }

    // Posicionamento do rodapé
    footer.y = cardHeight - footer.height;

    // Inserção dos componentes
    front.addChild( front.background, footer, heading );
  }

  //// Verso
  { let back = this.body.back;

    if( typeof back.background == 'function' ) back.background = back.background();
    back.addChild( back.background );
  }

  // Eventos
  this.addListener( 'rightclick', function( event ) {
    m.gameWindow.disableBrowserContextMenu = true;
  } );

  // Inserção dos elementos
  this.addChild( this.body.front );
}

/// Propriedades do protótipo
Card.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: {
    value: Card, enumerable: true
  },
  // Nome
  name: {
    value: '', writable: true, enumerable: true
  },
  // Corpo
  body: {
    value: {}, enumerable: true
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

/// Propriedades de 'body'
Object.defineProperties( Card.prototype.body, {
  // Frente
  front: {
    value: new PIXI.Container(), enumerable: true
  },
  // Verso
  back: {
    value: new PIXI.Container(), enumerable: true
  }
} );

/// Propriedades de 'body.front'
Object.defineProperties( Card.prototype.body.front, {
  // Plano de fundo
  background: {
    value: ( card ) => new PIXI.Sprite( PIXI.utils.TextureCache[ card.content.image ] ), writable: true, enumerable: true
  },
  // Estilo de texto
  textStyle: {
    value: new PIXI.TextStyle( {
      fontName: m.data.fonts.defaultFamily, tint: 0x000000
    } ),
    enumerable: true
  },
  // Cabeçalho
  heading: {
    value: new PIXI.Graphics(), enumerable: true
  },
  // Rodapé
  footer: {
    value: new PIXI.Graphics(), enumerable: true
  }
} );

/// Propriedades de 'body.back'
Object.defineProperties( Card.prototype.body.back, {
  // Plano de fundo
  background: {
    value: () => new PIXI.Sprite( PIXI.utils.TextureCache[ 'card-back' ] ), writable: true, enumerable: true
  }
} );

/// Propriedades de 'content'
Object.defineProperties( Card.prototype.content, {
  // Título
  title: {
    value: '', writable: true, enumerable: true
  },
  // Subtítulo
  subtitle: {
    value: '', writable: true, enumerable: true
  },
  // Imagem
  image: {
    value: undefined, writable: true, enumerable: true
  },
  // Tipagem
  typeset: {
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

/// Propriedades de 'content.typeset'
Object.defineProperties( Card.prototype.content.typeset, {
  // Ambiente
  environment: {
    value: '', writable: true, enumerable: true
  },
  // Ativação
  activation: {
    value: '', writable: true, enumerable: true
  },
  // Vigência
  availability: {
    value: '', writable: true, enumerable: true
  },
  // Raridade
  rarity: {
    value: '', writable: true, enumerable: true
  }
} );
