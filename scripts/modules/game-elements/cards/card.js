// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Card = function ( config = {} ) {
  // Identificadores
  var deck = config.deck,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( !deck || deck instanceof m.Deck );
    m.oAssert( this.name && content.title && content.subtitle && content.image && content.epigraph );
    m.oAssert( this.isToken || this.gridOrder );
    m.oAssert( !this.isToken || this.caller );
    m.oAssert( [ 'static', 'dynamic' ].includes( typeset.usage ) );
    m.oAssert( ( this.isToken && !typeset.rarity ) || [ 'common', 'uncommon', 'rare', 'unique' ].includes( typeset.rarity ) );
  }

  // Superconstrutor
  PIXI.Container.call( this );

  // Configurações da carta

  /// Nome
  if( this.isToken ) this.name += '-token';

  /// Moedas originais
  this.coins.base = this.coins.current;

  /// Corpo
  this.body.build();

  /// Baralho
  if( deck ) {
    // Adiciona carta ao baralho, e captura seu objeto de validação
    let deckValidation = deck.add( [ this ] );

    // Caso carta não tenha validado baralho, lança um erro
    if( !deckValidation.isValid ) throw new Error( `Card "${ this.name }" didn't validate in "${ deck.name }".` );
  }

  /// Interatividade
  this.buttonMode = this.interactive = true;

  /// Equipabilidade
  if( [ 'weapon', 'garment', 'implement' ].some( equipage => this.maxAttachments[ equipage ] ) ) Object.oAssignByCopy( this, m.equipable.call( this ) );

  /// Inserção de elementos
  this.addChild( this.body.front );

  // Eventos

  /// Exibe conteúdo da carta na moldura ativa
  this.addListener( 'click', m.GameFrame.showCard );

  /// Mostra menu de contexto do jogo
  this.addListener( 'rightclick', m.GameContextMenu.showContextMenu );
}

/// Propriedades do construtor
defineProperties: {
  // Tamanhos de cartas
  Card.sizes = {
    base: {
      width: 5, height: 7
    },
    poolSlot: {
      width: 75, height: 105
    },
    fieldSlot: {
      width: 110, height: 154
    },
    poolFrame: {
      width: 160, height: 224
    },
    fieldFrame: {
      width: 240, height: 336
    }
  };

  // Controla exibição das seções de cartas
  Card.sectionsVisibility = ( function () {
    // Identificadores
    var sectionsVisibility = {};

    // Define se por padrão seções de cartas são visíveis no campo
    sectionsVisibility.field = screen.availWidth >= 1400 && screen.availHeight >= 700 ? true : false;

    // Define se por padrão seções de cartas são visíveis nos róis
    sectionsVisibility.pool = screen.availWidth >= 1900 && screen.availHeight >= 950 ? true : false;

    // Define se por padrão seções de cartas são visíveis nas molduras
    sectionsVisibility.frame = false;

    // Define se por padrão seções de cartas são visíveis em listas
    sectionsVisibility.list = true;

    // Retorna objeto de controle da exibição de seção de cartas
    return sectionsVisibility;
  } )();

  // Iniciação de propriedades
  Card.init = function ( card ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( card instanceof Card );

    // Atribuição de propriedades iniciais

    /// Nome
    card.name = '';

    /// Baralho
    card.deck = null;

    /// Corpo
    card.body = {};

    /// Conteúdo
    card.content = {};

    /// Moedas
    card.coins = {};

    /// Ordem da carta em grades
    card.gridOrder = 0;

    /// Indica se carta é uma ficha
    card.isToken = false;

    /// Indica convocante da carta
    card.caller = null;

    /// Atividade
    card.activity = 'unlinked';

    /// Vinculatividade
    Object.oAssignByCopy( card, m.attachable.call( card ) );

    /// Alheia carta
    card.unlink = function () {
      // Não executa função caso carta já esteja alheia
      if( this.activity == 'unlinked' ) return false;

      // Caso carta esteja ativa ou suspensa, finda-a antes de a alhear
      if( [ 'suspended', 'active' ].includes( this.activity ) ) this.inactivate( 'ended' );

      // Identificadores
      var formerActivity = this.activity;

      // Sinaliza início da mudança de atividade
      m.events.cardActivityStart.unlinked.emit( this );

      // Se carta estiver em seu rol, retira-a de lá
      if( card.slot ) card.deck.owner.pool.remove( card, true );

      // Alheia carta
      this.activity = 'unlinked';

      // Alheia vinculados embutidos de carta
      for( let attachment of this.attachments.embedded ) attachment.unlink();

      // Sinaliza fim da mudança de atividade
      m.events.cardActivityEnd.unlinked.emit( this, { formerActivity: formerActivity } );

      // Retorna carta
      return this;
    }

    /// Retorna instância do construtor de lugar em que carta está
    card.getParentPlace = function ( placeConstructor ) {
      // Validação
      if( m.app.isInDevelopment )
        m.oAssert( [ m.Environment, m.Field, m.Pool, m.Table, m.Reserve, m.CardGrid, m.CardSlot ].includes( placeConstructor ) );

      // Captura ascendente direto de carta
      var parent = this.parent;

      // Itera por ascendentes de carta até encontrar um que seja o lugar alvo
      do {
        if( parent instanceof placeConstructor ) return parent;
        parent = parent?.parent;
      }
      while( parent );

      // Se carta não estiver em lugar passado, retorna falso
      return false;
    }

    /// Adapta carta para o tipo de tamanho alvo
    card.toSize = function ( sizeType ) {
      // Identificadores
      var cardFront = this.body.front;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( sizeType in Card.sizes );
        m.oAssert( sizeType != 'base' );
      }

      // Encerra função caso carta já esteja sob o tamanho alvo
      if( this.width == Card.sizes[ sizeType ].width && this.height == Card.sizes[ sizeType ].height ) return false;

      // Redimensiona carta
      for( let size of [ 'width', 'height' ] ) this[ size ] = Card.sizes[ sizeType ][ size ];

      // Alça rodapé da carta, para que não aumente o tamanho desta quando for redimensionado
      cardFront.footer.y = 0;

      // Ajusta seções da frente da carta segundo tipo do tamanho
      switch( sizeType ) {
        case 'poolSlot':
          for( let section of [ 'heading', 'footer' ] ) {
            // Exibição da seção
            cardFront[ section ].visible = Card.sectionsVisibility.pool;

            // Ajuste da seção
            adjustFrontSection( section, 2.1 );
          }
          break;
        case 'fieldSlot':
          for( let section of [ 'heading', 'footer' ] ) {
            // Exibição da seção
            cardFront[ section ].visible = Card.sectionsVisibility.field;

            // Ajuste da seção
            adjustFrontSection( section, 1.8 );
          }
          break;
        case 'poolFrame':
          for( let section of [ 'heading', 'footer' ] ) {
            // Exibição da seção
            cardFront[ section ].visible = Card.sectionsVisibility.frame;

            // Ajuste da seção
            adjustFrontSection( section, 1.3 );
          }
          break;
        case 'fieldFrame': {
          for( let section of [ 'heading', 'footer' ] ) {
            // Exibição da seção
            cardFront[ section ].visible = Card.sectionsVisibility.frame;

            // Ajuste da seção
            adjustFrontSection( section, 1 );
          }
        }
      }

      // Recoloca rodapé da carta em sua posição padrão
      cardFront.footer.y = this.getLocalBounds().height - cardFront.footer.height;

      // Retorna alvo
      return this;

      // Ajusta seção da face frontal da carta
      function adjustFrontSection( section, resizeRatio ) {
        // Redimensionamento da seção
        cardFront[ section ].scale.set( 1, resizeRatio );

        // Redimensionamento do conteúdo da seção
        cardFront[ section ].content.scale.set( resizeRatio, 1 );

        // Centralização do conteúdo da seção
        cardFront[ section ].content.x = cardFront.background.width * .5 - cardFront[ section ].content.width * .5;
      }
    }

    // Atribuição de propriedades de 'body'
    let body = card.body;

    /// Monta corpo da carta
    body.build = function ( onlyFront = false ) {
      // Identificadores
      var [ cardWidth, cardHeight ] = [ Card.sizes.fieldFrame.width, Card.sizes.fieldFrame.height ];

      // Monta frente da carta
      buildFront.call( this );

      // Monta verso da carta
      if( !onlyFront ) buildBack.call( this );

      // Retorna alvo
      return this;

      // Monta frente da carta
      function buildFront() {
        // Identificadores
        var front = this.front = new PIXI.Container(),
            heading = this.front.heading = new PIXI.Graphics(),
            footer = this.front.footer = new PIXI.Graphics(),
            textStyle = {
              fontName: m.assets.fonts.sourceSansPro.large.name, fontSize: -11, tint: m.data.colors.black
            };

        // Plano de fundo
        front.background = new PIXI.Sprite( PIXI.utils.TextureCache[ card.content.image ] );

        /// Medidas
        [ front.background.width, front.background.height ] = [ cardWidth, cardHeight ];

        // Configurações do cabeçalho e do rodapé
        for( let section of [ heading, footer ] ) {
          // Geração do texto
          section.content = new PIXI.BitmapText( section == heading ? card.content.title : card.content.subtitle, textStyle );

          // Inserção do texto
          section.addChild( section.content );

          // Plano de fundo

          /// Confere-lhe um plano de fundo
          section.beginFill( m.data.colors.white );

          /// Corporifica-o
          section.drawRect( 0, 0, cardWidth, section.content.height + 2 );

          /// Encerra preenchimento do plano de fundo
          section.endFill();

          // Posicionamento do texto
          section.content.position.set( section.width * .5 - section.content.width * .5, section.height * .5 - section.content.height * .5 );

          // Exibição da seção
          section.visible = Card.sectionsVisibility.frame;
        }

        // Posicionamento do rodapé
        footer.y = cardHeight - footer.height;

        // Inserção dos componentes
        front.addChild( front.background, footer, heading );
      }

      // Monta verso da carta
      function buildBack() {
        // Identificadores
        var back = this.back = new PIXI.Container();

        // Plano de fundo
        back.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'card-back-circle' ] );

        // Inserção dos componentes
        back.addChild( back.background );
      }
    }

    /// Atualiza exibição das seções de carta
    body.updateSectionsVisibility = function( scope ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( scope in Card.sectionsVisibility );

      // Atualização da exibição das seções
      for( let section of [ 'heading', 'footer' ] ) this.front[ section ].visible = Card.sectionsVisibility[ scope ];
    }

    // Atribuição de propriedades de 'content'
    let content = card.content;

    /// Título
    content.title = '';

    /// Subtítulo
    content.subtitle = '';

    /// Imagem
    content.image = '';

    /// Tipagem
    content.typeset = {};

    /// Estatísticas
    content.stats = {};

    /// Efeitos
    content.effects = {};

    /// Epígrafe
    content.epigraph = '';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = null;

    /// Uso
    typeset.usage = '';

    /// Raridade
    typeset.rarity = '';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Eventos
    effects.events = [];

    /// Descrição
    effects.description = '';

    // Atribuição de propriedades de 'coins'
    let coins = card.coins;

    /// Original
    coins.base = 0;

    /// Atual
    coins.current = 100;
  }

  // Retorna limite de cartas iguais permitidas no conjunto de baralhos de um jogador
  Card.getRarityModifier = function ( card ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( card instanceof Card );

    // Identificação do modificador de raridade
    switch( card.content.typeset.rarity ) {
      case 'common':
        return 4;
      case 'uncommon':
        return 3;
      case 'rare':
        return 2;
      case 'unique':
        return 1;
      default:
        return 0;
    }
  }
}

/// Propriedades do protótipo
Card.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: Card }
} );
