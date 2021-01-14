// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Card = function ( config ) {
  // Identificadores
  var [ owner, activity = 'unlinked' ] = [ config.owner, config.activity ],
      [ name, content, typeset ] = [ this.name, this.content, this.content.typeset ],
      [ cardWidth, cardHeight ] = [ m.Field.slotWidth, m.Field.slotHeight ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( !owner || owner instanceof m.Player );
    m.oAssert( name && content.title && content.subtitle && content.image && content.epigraph );
    m.oAssert( [ 'physical', 'astral' ].includes( typeset.environment ) );
    m.oAssert( [ 'straight', 'conjurable', 'equippable', 'channelable' ].includes( typeset.activation ) );
    m.oAssert( typeset.attachability.length && typeset.attachability.every( value => [ 'humanoid', 'equipment', 'magic', 'slot' ].includes( value ) ) );
    m.oAssert( [ 'static', 'dynamic' ].includes( typeset.availability ) );
    m.oAssert( [ 'common', 'uncommon', 'rare', 'unique' ].includes( typeset.rarity ) );
    m.oAssert( [ 'active', 'inactive', 'unlinked' ].includes( activity ) );
  }

  // Superconstrutor
  PIXI.Container.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Geral
  this.buttonMode = this.interactive = true;

  /// Dono
  this.owner = owner || null;

  /// Paridade
  this.parity = this.owner?.parity;

  /// Corpo

  //// Frente
  { let front = this.body.front = new PIXI.Container(),
        textStyle = this.body.front.textStyle = new PIXI.TextStyle( {
          fontName: m.data.fonts.defaultFamily, tint: 0x000000
        } ),
        heading = this.body.front.heading = new PIXI.Graphics(),
        footer = this.body.front.footer = new PIXI.Graphics();

    // Plano de fundo
    front.background = new PIXI.Sprite( PIXI.utils.TextureCache[ content.image ] );

    // Configurações do cabeçalho e do rodapé
    for( let section of [ heading, footer ] ) {
      // Geração do texto
      section.content = new PIXI.BitmapText( section == heading ? content.title : content.subtitle, front.textStyle );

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
  { let back = this.body.back = new PIXI.Container();

    // Plano de fundo
    back.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'card-back' ] );

    back.addChild( back.background );
  }

  /// Atividade
  this.activity = activity;

  /// Vinculatividade
  Object.oAssign( this, m.attacher );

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
  // Dono
  owner: {
    value: undefined, writable: true, enumerable: true
  },
  // Paridade
  parity: {
    value: '', writable: true, enumerable: true
  },
  // Corpo
  body: {
    value: {}, writable: true, enumerable: true
  },
  // Conteúdo
  content: {
    value: {}, writable: true, enumerable: true
  },
  // Atividade
  activity: {
    value: '', writable: true, enumerable: true
  },
  // Identifica se carta está ou não em ambiente passado
  isAt: {
    value: function ( environment ) {
      if( m.gameWindow.developmentEnv ) m.oAssert( [ m.Field, m.Pool, m.Table, m.Reserve ].includes( environment ) );

      var parent = this.parent;
      do {
        if( parent instanceof environment ) return parent;
        parent = parent?.parent;
      }
      while( parent );
      return false;
    }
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
  // Vinculamento
  attachability: {
    value: [], writable: true, enumerable: true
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
