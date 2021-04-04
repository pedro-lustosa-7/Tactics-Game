// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Card = function ( config ) {
  // Identificadores
  var deck = config?.deck,
      [ name, content, typeset ] = [ this.name, this.content, this.content.typeset ];

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( !deck || deck instanceof m.Deck );
    m.oAssert( name && content.title && content.subtitle && content.image && content.epigraph );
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

  /// Interatividade
  this.buttonMode = this.interactive = true;

  /// Equipabilidade
  if( [ 'weapon', 'garment', 'implement' ].some( equipage => this.maxAttachments[ equipage ] ) ) Object.oAssign( this, m.equipable );

  /// Inserção de elementos
  this.addChild( this.body.front );

  // Eventos

  /// Exibe conteúdo da carta na moldura ativa
  this.addListener( 'click', m.GameFrame.showCard );

  /// Mostra menu de contexto do jogo
  this.addListener( 'rightclick', m.GameContextMenu.showContextMenu );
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

      /// Valor
      card.value = 0;

      /// Atividade
      card.activity = 'unlinked';

      /// Vinculatividade
      Object.oAssign( card, m.attachable );

      /// Ativa carta
      card.activate = function ( target ) {
        // Identificadores
        var formerActivity = this.activity,
            [ match, deck ] = [ m.GameMatch.current, this.deck ],
            [ isBeing, isEquipment, isMagic ] = [ this instanceof m.Being, this instanceof m.Equipment, this instanceof m.Magic ],
            [ slotName, attacher, channeler ] = [ isBeing ? target : null, isEquipment ? target : null, isMagic ? target : null ];

        // Validação
        if( m.app.isInDevelopment ) {
          m.oAssert( deck instanceof m.MainDeck );

          // Para vinculados embutidos
          if( this.isEmbedded ) m.oAssert( this.attacher.activity == 'active' );

          // Para magias
          if( isMagic ) m.oAssert( formerActivity != 'active' );
        }

        // Procedimento para entes
        if( isBeing ) {
          // Coloca ente no campo, ou encerra função caso isso não tenha sido possível
          if( !match.environments.field.put( this, slotName ) ) return false;
        }

        // Procedimento para equipamentos
        else if( isEquipment ) {
          // Equipa vinculados externos, ou encerra função caso isso não tenha sido possível
          if( !this.isEmbedded && !attacher.equip( this, 'external' ) ) return false;
        }

        // Procedimento para magias
        else if( isMagic ) {
          // Captura arranjo de magias conhecidas do canalizador a ser dono da magia alvo
          let knowMagics = channeler.content.stats.combativeness.channeling.paths[ this.content.typeset.path ].magics;

          // Encerra função caso canalizador já conheça magia alvo
          if( knowMagics.includes( this ) ) return false;

          // Adiciona magia alvo à lista de magias do canalizador
          knowMagics.push( this );

          // Identifica que canalizador é o dono da magia
          this.channeler = channeler;
        }

        // Procedimentos para caso carta ainda não esteja ativa
        if( formerActivity != 'active' ) {
          // Remove carta da lista de cartas sob sua atividade atual, se aplicável
          if( !this.isEmbedded ) deck.cards[ formerActivity ]?.splice( deck.cards[ formerActivity ].indexOf( this ), 1 );

          // Altera atividade
          this.activity = 'active';

          // Adiciona carta à lista de cartas de sua nova atividade, se aplicável
          if( !this.isEmbedded ) deck.cards.active?.push( this );

          // Ativa vinculados embutidos da carta
          for( let attachment of this.attachments.embedded ) attachment.activate( this );

          // Sinaliza mudança de atividade
          m.events.cardChange.active.emit( this, formerActivity );
        }

        // Altera estilo de casa atual da carta
        this.slot?.toStyle( isBeing ? 'inUse' : 'active' );

        // Caso carta não seja um equipamento, encerra função
        if( !isEquipment ) return this;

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
        var formerActivity = this.activity,
            [ match, deck ] = [ m.GameMatch.current, this.deck ],
            [ isBeing, isEquipment, isMagic ] = [ this instanceof m.Being, this instanceof m.Equipment, this instanceof m.Magic ];

        // Validação
        if( m.app.isInDevelopment ) {
          m.oAssert( deck instanceof m.MainDeck );
          m.oAssert( [ 'suspended', 'withdrawn', 'ended' ].includes( newActivity ) );

          // Para vinculados embutidos
          if( this.isEmbedded ) m.oAssert( this.attacher.activity != 'active' || this.content.typeset.usage == 'dynamic' );
        }

        // Encerra função caso carta já esteja com atividade alvo
        if( formerActivity == newActivity ) return false;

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

        // Procedimento para magias, se com um dono
        if( isMagic && this.channeler ) {
          // Captura arranjo de magias conhecidas do dono da magia
          let knowMagics = this.channeler.content.stats.combativeness.channeling.paths[ this.content.typeset.path ].magics;

          // Encerra função caso canalizador não conheça magia alvo
          if( !knowMagics.includes( this ) ) return false;

          // Remove magia alvo da lista de magias do canalizador
          knowMagics.splice( knowMagics.indexOf( this ), 1 );

          // Desrelaciona canalizador de magia
          this.channeler = null;
        }

        // Remove carta da lista de cartas sob sua atividade atual, se aplicável
        if( !this.isEmbedded ) deck.cards[ formerActivity ]?.splice( deck.cards[ formerActivity ].indexOf( this ), 1 );

        // Altera atividade
        this.activity = newActivity;

        // Adiciona carta à lista de cartas de sua nova atividade, se aplicável
        if( !this.isEmbedded ) deck.cards[ this.activity ]?.push( this );

        // Altera estilo de casa atual da carta
        this.slot?.toStyle( newActivity );

        // Inativa vinculados de carta
        for( let attachmentType in this.attachments ) {
          for( let attachment of this.attachments[attachmentType] ) {
            // Inativação de equipamentos
            if( attachment instanceof m.Equipment ) attachment.inactivate( newActivity );
          }
        }

        // Sinaliza mudança de atividade
        m.events.cardChange[ newActivity ].emit( this, formerActivity );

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
              cardFront[ section ].visible = m.app.showCardSections.pool;

              // Ajuste da seção
              adjustFrontSection( section, 2.1 );
            }
            break;
          case 'fieldSlot':
            for( let section of [ 'heading', 'footer' ] ) {
              // Exibição da seção
              cardFront[ section ].visible = m.app.showCardSections.field;

              // Ajuste da seção
              adjustFrontSection( section, 1.8 );
            }
            break;
          case 'poolFrame':
            for( let section of [ 'heading', 'footer' ] ) {
              // Exibição da seção
              cardFront[ section ].visible = m.app.showCardSections.frame;

              // Ajuste da seção
              adjustFrontSection( section, 1.3 );
            }
            break;
          case 'fieldFrame': {
            for( let section of [ 'heading', 'footer' ] ) {
              // Exibição da seção
              cardFront[ section ].visible = m.app.showCardSections.frame;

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
                fontName: m.assets.fonts.sourceSansPro.name, fontSize: -11, tint: m.data.colors.black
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
            section.beginFill( m.data.colors.white );
            section.drawRect( 0, 0, cardWidth, section.content.height + 2 );
            section.endFill();

            // Posicionamento do texto
            section.content.position.set( section.width * .5 - section.content.width * .5, section.height * .5 - section.content.height * .5 );

            // Exibição da seção
            section.visible = m.app.showCardSections.frame;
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
        if( m.app.isInDevelopment ) m.oAssert( scope in m.app.showCardSections );

        // Atualização da exibição das seções
        for( let section of [ 'heading', 'footer' ] ) this.front[ section ].visible = m.app.showCardSections[ scope ];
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
    }
  }
} );

/// Propriedades do protótipo
Card.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: Card }
} );
