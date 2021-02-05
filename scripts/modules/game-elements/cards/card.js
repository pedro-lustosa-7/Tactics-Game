// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Card = function ( config ) {
  // Identificadores
  var [ owner, activity = 'unlinked' ] = [ config?.owner, config?.activity ],
      [ name, content, typeset ] = [ this.name, this.content, this.content.typeset ],
      [ cardWidth, cardHeight ] = [ m.Field.slotWidth, m.Field.slotHeight ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( !owner || owner instanceof m.Player );
    m.oAssert( name && content.title && content.subtitle && content.image && content.epigraph );
    m.oAssert( [ 'physical', 'astral' ].includes( typeset.environment ) );
    m.oAssert( [ 'straight', 'conjurable', 'equippable', 'channelable' ].includes( typeset.activation ) );
    m.oAssert( typeset.attachability.length );
    m.oAssert( [ 'static', 'dynamic' ].includes( typeset.usability ) );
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

/// Propriedades do construtor
Object.defineProperties( Card, {
  // Iniciação de propriedades
  init: {
    value: function ( card ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( card instanceof Card );

      // Atribuição de propriedades iniciais

      /// Nome
      card.name = '';

      /// Dono
      card.owner = undefined;

      /// Corpo
      card.body = {};

      /// Conteúdo
      card.content = {};

      /// Atividade
      card.activity = '';

      // Retorna instância do construtor de lugar em que carta está
      card.getPlace = function ( place ) {
        if( m.gameWindow.developmentEnv ) m.oAssert( [ m.Field, m.Pool, m.Table, m.Reserve, m.CardGrid, m.CardSlot ].includes( place ) );

        var parent = this.parent;
        do {
          if( parent instanceof place ) return parent;
          parent = parent?.parent;
        }
        while( parent );
        return false;
      }

      // Atribuição de propriedades de 'content'
      let content = card.content;

      /// Título
      content.title = '';

      /// Subtítulo
      content.subtitle = '';

      /// Imagem
      content.image = undefined;

      /// Tipagem
      content.typeset = {};

      /// Estatísticas
      content.stats = {};

      /// Epígrafe
      content.epigraph = '';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Ambiente
      typeset.environment = '';

      /// Ativação
      typeset.activation = '';

      /// Vinculamento
      typeset.attachability = [];

      /// Vigência
      typeset.usability = '';

      /// Raridade
      typeset.rarity = '';
    }
  }
} );

/// Propriedades do protótipo
Card.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: Card }
} );
