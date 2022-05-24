// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Card = function ( config = {} ) {
  // Identificadores
  var deck = config.deck,
      { content, content: { typeset }, content: { stats } } = this;

  // Até que quantidade de moedas de uma carta seja definida, torna-a 100
  if( !stats.command && !this.isToken ) this.coins.current ||= 100;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( !deck || deck instanceof m.Deck );
    m.oAssert( this.name && content.title && content.subtitle && content.image && content.epigraph );
    m.oAssert( this.isToken || this.gridOrder );
    m.oAssert( !this.isToken || this.summoner );
    m.oAssert( ( ( stats.command || this.isToken ) && !this.coins.current ) || ( this.coins.current >= 5 && this.coins.current <= 200 ) );
    m.oAssert( [ 'static', 'dynamic' ].includes( typeset.usage ) );
    m.oAssert( ( typeset.availability >= 1 && typeset.availability <= 4 ) || ( this.isToken && !typeset.availability ) );
    m.oAssert( content.effects.actions.every(
      action => typeof action.execute == 'function' && [ 'creation' ].includes( action.executeOn )
    ) );
  }

  // Superconstrutor
  PIXI.Container.call( this );

  // Configurações pós-superconstrutor

  /// Ajusta nome de fichas
  if( this.isToken ) this.name += '-token';

  /// Define moedas originais
  this.coins.base = this.coins.current;

  /// Define corpo
  this.body.build();

  /// Se existente, adiciona carta ao baralho passado, e lança um erro caso ela não o tenha validado
  if( deck && !deck.add( [ this ] ).isValid ) throw new Error( `Card "${ this.name }" didn't validate in "${ deck.name }".` );

  /// Torna carta interativa
  this.buttonMode = this.interactive = true;

  /// Define se carta pode se vincular a equipamentos
  if( [ 'weapon', 'garment', 'implement' ].some( equipage => this.maxAttachments[ equipage ] ) ) Object.oAssignByCopy( this, m.equipable.call( this ) );

  /// Inseri no contedor da carta sua frente
  this.addChild( this.body.front );

  // Eventos

  /// Para exibir conteúdo da carta na moldura ativa
  this.addListener( 'click', m.GameFrame.showCard );

  /// Para mostrar menu de ações da carta, quando aplicável
  this.addListener( 'rightclick', m.ActionsMenu.build );

  /// Para selecionar alvo de uma ação, quando aplicável
  this.addListener( 'dblclick', m.GameAction.selectTarget );

  // Executa efeitos a serem ativados com a criação da carta, quando existentes
  content.effects.actions.filter( action => action.executeOn == 'creation' ).forEach( action => action.execute( this ) );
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

    // Define se por padrão seções de cartas são visíveis em campos
    sectionsVisibility.field = screen.availWidth >= 1400 && screen.availHeight >= 700 ? true : false;

    // Define se por padrão seções de cartas são visíveis em róis
    sectionsVisibility.pool = screen.availWidth >= 1900 && screen.availHeight >= 950 ? true : false;

    // Define se por padrão seções de cartas são visíveis em molduras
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

    /// Indica se carta está sendo usada
    card.isInUse = false;

    /// Indica se carta é uma ficha
    card.isToken = false;

    /// Indica convocante da carta
    card.summoner = null;

    /// Atividade
    card.activity = 'unlinked';

    /// Ações
    card.actions = [];

    /// Vinculatividade
    Object.oAssignByCopy( card, m.attachable.call( card ) );

    /// Alheia carta
    card.unlink = function () {
      // Identificadores
      var [ formerActivity, formerUsage, deck ] = [ this.activity, this.isInUse, this.deck ?? this.summoner.deck ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.isToken || formerActivity != 'active' );
        m.oAssert( !this.attachments.external.some( attachment => attachment instanceof m.Equipment ) );
      }

      // Encerra função caso carta já esteja alheia
      if( formerActivity == 'unlinked' ) return this;

      // Sinaliza início da mudança de atividade
      m.events.cardActivityStart.unlinked.emit( this );

      // Sinaliza início da mudança de uso, se aplicável
      if( formerUsage ) m.events.cardUseStart.useOut.emit( this, { useTarget: this } );

      // Se carta estiver em um ambiente, retira-a de lá
      if( this.slot ) this.slot.environment instanceof m.Field ? this.slot.environment.remove( this ) : deck.owner.pool.remove( this, true );

      // Alheia carta
      this.activity = 'unlinked';

      // Identifica que carta não está mais sendo usada
      this.isInUse = false;

      // Itera por tipos de vinculação do ente
      for( let attachmentType in this.attachments ) {
        // Cria arranjo de cartas atualmente vinculadas a ente
        let attachments = this.attachments[ attachmentType ].slice();

        // Itera por vinculados
        for( let attachment of attachments ) {
          // Alheia equipamentos
          if( attachment instanceof m.Equipment ) attachment.unlink()

          // Desusa magias
          else if( attachment instanceof m.Magic ) attachment.disuse();
        }
      }

      // Sinaliza fim da mudança de uso, se aplicável
      if( formerUsage ) m.events.cardUseEnd.useOut.emit( this, { useTarget: this } );

      // Sinaliza fim da mudança de atividade
      m.events.cardActivityEnd.unlinked.emit( this, { formerActivity: formerActivity } );

      // Retorna carta
      return this;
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
        back.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'card-back' ] );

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

    /// Vinculação
    typeset.attachability = null;

    /// Uso
    typeset.usage = '';

    /// Disponibilidade
    typeset.availability = 0;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Ações
    effects.actions = [];

    /// Descrição
    effects.description = '';

    // Atribuição de propriedades de 'coins'
    let coins = card.coins;

    /// Original
    coins.base = 0;

    /// Atual
    coins.current = 0;

    // Atribuição de propriedades de 'actions'
    let actions = card.actions;

    /// Arranjo de ações singulares cometidas
    actions.singleCommitments = [];
  }
}

/// Propriedades do protótipo
Card.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: Card }
} );
