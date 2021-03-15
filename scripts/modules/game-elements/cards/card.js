// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Card = function ( config ) {
  // Identificadores
  var deck = config?.deck,
      [ name, content, typeset ] = [ this.name, this.content, this.content.typeset ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( !deck || deck instanceof m.Deck );
    m.oAssert( name && content.title && content.subtitle && content.image && content.epigraph );
    m.oAssert( [ 'physical', 'astral' ].includes( typeset.environment ) );
    m.oAssert( typeset.attachability.length );
    m.oAssert( [ 'static', 'dynamic' ].includes( typeset.usage ) );
    m.oAssert( [ 'common', 'uncommon', 'rare', 'unique' ].includes( typeset.rarity ) );
  }

  // Superconstrutor
  PIXI.Container.call( this );

  // Configurações da carta

  /// Corpo
  this.body.build();

  /// Baralho
  deck?.add( this );

  /// Vinculatividade
  Object.oAssign( this, m.attacher );

  /// Interatividade
  this.buttonMode = this.interactive = true;

  /// Inserção de elementos
  this.addChild( this.body.front );

  // Eventos

  /// Exibe conteúdo da carta na tela ativa
  this.addListener( 'click', m.GameFrame.showCardContent );

  /// Previne exibição do menu de contexto do navegador
  this.addListener( 'rightclick', function() {
    m.gameWindow.disableBrowserContextMenu = true;
  } );
}

/// Propriedades do construtor
Object.defineProperties( Card, {
  // Tamanhos de cartas
  sizes: {
    value: {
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
    },
    enumerable: true
  },
  // Iniciação de propriedades
  init: {
    value: function ( card ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( card instanceof Card );

      // Atribuição de propriedades iniciais

      /// Nome
      card.name = '';

      /// Baralho
      card.deck = null;

      /// Corpo
      card.body = {};

      /// Conteúdo
      card.content = {};

      /// Valor
      card.value = 0;

      /// Atividade
      card.activity = 'unlinked';

      /// Ativa carta
      card.activate = function ( target ) {
        // Identificadores
        var [ match, deck ] = [ m.GameMatch.current, this.deck ],
            [ isBeing, isEquipment ] = [ this instanceof m.Being, this instanceof m.Equipment ],
            [ slotName, attacher ] = [ isBeing ? target : null, isEquipment ? target : null ];

        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( deck instanceof m.MainDeck );

          // Para vinculados embutidos
          if( this.isEmbedded ) m.oAssert( this.attacher.activity == 'active' );
        }

        // Procedimento para entes
        if( isBeing ) {
          // Coloca ente no campo, ou encerra função caso isso não tenha sido possível
          if( !match.environments.field.put( this, slotName ) ) return false;
        }

        // Procedimento para equipamentos
        if( isEquipment ) {
          // Equipa vinculados externos, ou encerra função caso isso não tenha sido possível
          if( !this.isEmbedded && !attacher.equip( this, 'external' ) ) return false;
        }

        // Remove carta da lista de cartas sob sua atividade atual, se aplicável
        if( !this.isEmbedded ) deck.cards[ this.activity ]?.splice( deck.cards[ this.activity ].indexOf( this ), 1 );

        // Altera atividade
        this.activity = 'active';

        // Altera estilo de casa atual da carta
        this.slot?.toStyle( 'active' );

        // Adiciona carta à lista de cartas de sua nova atividade, se aplicável
        if( !this.isEmbedded ) deck.cards[ this.activity ]?.push( this );

        // Ativa vinculados embutidos da carta
        for( let attachment of this.attachments.embedded ) attachment.activate( this );

        // Caso a carta seja um ente, encerra função
        if( isBeing ) return this;

        // Usa equipamento, se estático
        if( this.content.typeset.usage == 'static' ) this.use();

        // Validação de uso automático para armas
        useWeapons: if( this instanceof m.Weapon ) {
          if( !attacher.hands.available ) break useWeapons;
          if( attacher.hands.available == 1 && this.content.typeset.wielding == 'two-handed' ) break useWeapons;

          this.use( !attacher.content.stats.effectivity.primary.source ? 'primary' : 'secondary' );
        }

        // Retorna carta
        return this;
      }

      /// Inativa carta
      card.inactivate = function ( newActivity ) {
        // Identificadores
        var [ match, deck ] = [ m.GameMatch.current, this.deck ],
            [ isBeing, isEquipment ] = [ this instanceof m.Being, this instanceof m.Equipment ];

        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( deck instanceof m.MainDeck );
          m.oAssert( [ 'suspended', 'withdrawn', 'ended' ].includes( newActivity ) );

          // Para vinculados embutidos
          if( this.isEmbedded ) m.oAssert( this.attacher.activity != 'active' || this.content.typeset.usage == 'dynamic' );
        }

        // Encerra função caso carta já esteja com atividade alvo
        if( this.activity == newActivity ) return false;

        // Procedimento para entes
        if( isBeing  ) {
          // Coloca ente no rol, ou encerra função caso isso não tenha sido possível
          if( this.activity == 'active' && !deck.owner.pool.put( this ) ) return false;
        }

        // Procedimento para equipamentos
        if( isEquipment ) {
          // Para equipamentos ativos: desequipa equipamento, ou, se ele for um vinculado embutido, apenas o desusa
          if( this.activity == 'active' ) this.isEmbedded ? this.disuse() : this.attacher.unequip( this );
        }

        // Remove carta da lista de cartas sob sua atividade atual, se aplicável
        if( !this.isEmbedded ) deck.cards[ this.activity ]?.splice( deck.cards[ this.activity ].indexOf( this ), 1 );

        // Altera atividade
        this.activity = newActivity;

        // Altera estilo de casa atual da carta
        this.slot?.toStyle( newActivity );

        // Adiciona carta à lista de cartas de sua nova atividade, se aplicável
        if( !this.isEmbedded ) deck.cards[ this.activity ]?.push( this );

        // Inativa vinculados de carta
        for( let attachmentType in this.attachments ) {
          for( let attachment of this.attachments[attachmentType] ) {
            if( attachment instanceof m.Equipment ) attachment.inactivate( newActivity );
          }
        }

        // Retorna carta
        return this;
      }

      /// Alheia carta
      card.unlink = function () {
        // Não executa função caso carta já esteja alheia
        if( this.activity == 'unlinked' ) return false;

        // Suspende carta
        this.inactivate( 'suspended' );

        // Remove carta da lista de cartas sob sua atividade atual, se aplicável
        if( !this.isEmbedded ) this.deck.cards[ this.activity ]?.splice( this.deck.cards[ this.activity ].indexOf( this ), 1 );

        // Se carta estiver em seu rol, retira-a de lá
        if( card.slot ) card.deck.owner.pool.remove( card, true );

        // Alheia carta
        this.activity = 'unlinked';

        // Alheia vinculados embutidos de carta
        for( let attachment of this.attachments.embedded ) attachment.unlink();

        // Retorna carta
        return this;
      }

      /// Retorna instância do construtor de lugar em que carta está
      card.getParentPlace = function ( placeConstructor ) {
        // Validação
        if( m.gameWindow.developmentEnv )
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
        if( m.gameWindow.developmentEnv ) {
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
              cardFront[ section ].visible = m.gameWindow.showCardSections.pool;

              // Ajuste da seção
              adjustFrontSection( section, 2.1 );
            }
            break;
          case 'fieldSlot':
            for( let section of [ 'heading', 'footer' ] ) {
              // Exibição da seção
              cardFront[ section ].visible = m.gameWindow.showCardSections.field;

              // Ajuste da seção
              adjustFrontSection( section, 1.8 );
            }
            break;
          case 'poolFrame':
            for( let section of [ 'heading', 'footer' ] ) {
              // Exibição da seção
              cardFront[ section ].visible = m.gameWindow.showCardSections.frame;

              // Ajuste da seção
              adjustFrontSection( section, 1.3 );
            }
            break;
          case 'fieldFrame': {
            for( let section of [ 'heading', 'footer' ] ) {
              // Exibição da seção
              cardFront[ section ].visible = m.gameWindow.showCardSections.frame;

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
                fontName: m.assets.fonts.sourceSansPro.names.small, tint: 0x000000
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
            section.beginFill( 0xFFFFFF );
            section.drawRect( 0, 0, cardWidth, section.content.height + 2 );
            section.endFill();

            // Posicionamento do texto
            section.content.position.set( section.width * .5 - section.content.width * .5, section.height * .5 - section.content.height * .5 );

            // Exibição da seção
            section.visible = m.gameWindow.showCardSections.frame;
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
        if( m.gameWindow.developmentEnv ) m.oAssert( scope in m.gameWindow.showCardSections );

        // Atualização da exibição das seções
        for( let section of [ 'heading', 'footer' ] ) this.front[ section ].visible = m.gameWindow.showCardSections[ scope ];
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

      /// Epígrafe
      content.epigraph = '';

      /// Monta seção renderizável com título da carta
      content.buildTitle = function () {
        // Identificadores
        var titleContainer = new PIXI.Container(),
            titleText = new PIXI.BitmapText( this.title, { fontName: m.assets.fonts.sourceSansPro.names.medium } ),
            titleIcon = ( function () {
              // Identificadores
              var iconPath =
                card instanceof m.Being ? { super: 'races', sub: card.content.typeset.race } :
                card instanceof m.Equipment ? { super: 'equipages', sub: card.content.typeset.equipage } :
                { super: 'paths', sub: card.content.typeset.path };

              // Retorna ícone do título
              return new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons[ iconPath.super ][ iconPath.sub ] ] );
            } )();

        // Inserção dos elementos
        titleContainer.addChild( titleText, titleIcon );

        // Redimensionamento do ícone
        titleIcon.scale.set( .34 );

        // Posicionamento dos elementos

        /// Ícone
        titleIcon.position.set( 0 );

        /// Título
        titleText.position.set( titleIcon.width + 10, titleContainer.height * .5 - titleText.height * .5 );

        // Retorna contedor do título
        return titleContainer;
      }

      /// Monta seção renderizável com epígrafe da carta
      content.buildEpigraph = function ( maxWidth = 0 ) {
        // Identificadores
        var epigraphContainer = new PIXI.Container(),
            textStyle = {
              fontName: m.assets.fonts.sourceSansPro.names.medium, fontSize: -16, maxWidth: maxWidth
            },
            epigraphText = new PIXI.BitmapText( this.epigraph, textStyle );

        // Inserção da epígrafe
        epigraphContainer.addChild( epigraphText );

        // Retorna contedor da epígrafe
        return epigraphContainer;
      }

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Ambiente
      typeset.environment = '';

      /// Vinculamento
      typeset.attachability = [];

      /// Uso
      typeset.usage = '';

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
