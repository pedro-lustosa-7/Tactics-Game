// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Card = function ( config ) {
  // Identificadores
  var deck = config?.deck,
      [ name, content, typeset ] = [ this.name, this.content, this.content.typeset ],
      [ cardWidth, cardHeight ] = [ Card.sizes.fieldFrame.width, Card.sizes.fieldFrame.height ];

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

  // Atribuição de propriedades pós-superconstrutor

  /// Geral
  this.buttonMode = this.interactive = true;

  /// Baralho
  deck?.add( this );

  /// Corpo
  this.body.make( cardWidth, cardHeight );

  /// Vinculatividade
  Object.oAssign( this, m.attacher );

  // Eventos

  /// Exibe conteúdo da carta na tela ativa
  this.addListener( 'click', m.GameFrame.showContent );

  /// Previne exibição do menu de contexto do navegador
  this.addListener( 'rightclick', function() {
    m.gameWindow.disableBrowserContextMenu = true;
  } );

  // Inserção dos elementos
  this.addChild( this.body.front );
}

/// Propriedades do construtor
Object.defineProperties( Card, {
  // Tamanhos de cartas
  sizes: {
    value: {
      base: {
        width: 5, height: 7, ratio: 1
      },
      poolSlot: {
        width: 75, height: 105, ratio: 15
      },
      fieldSlot: {
        width: 110, height: 154, ratio: 22
      },
      poolFrame: {
        width: 160, height: 224, ratio: 32
      },
      fieldFrame: {
        width: 240, height: 336, ratio: 48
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

      /// Atividade da carta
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

      // Alheia carta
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

      // Retorna instância do construtor de lugar em que carta está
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

      // Atribuição de propriedades de 'body'
      let body = card.body;

      /// Monta corpo da carta
      body.make = function ( cardWidth, cardHeight, onlyFront = false ) {
        // Monta frente da carta
        makeFront.call( this );

        // Monta verso da carta
        if( !onlyFront ) makeBack.call( this );

        // Retorna alvo
        return this;

        // Monta frente da carta
        function makeFront() {
          // Identificadores
          var front = this.front = new PIXI.Container(),
              textStyle = this.front.textStyle = new PIXI.TextStyle( {
                fontName: m.data.fonts.defaultFamily, fontSize: 33, tint: 0x000000
              } ),
              heading = this.front.heading = new PIXI.Graphics(),
              footer = this.front.footer = new PIXI.Graphics();

          // Plano de fundo
          front.background = new PIXI.Sprite( PIXI.utils.TextureCache[ card.content.image ] );

          /// Medidas
          [ front.background.width, front.background.height ] = [ cardWidth, cardHeight ];

          // Configurações do cabeçalho e do rodapé
          for( let section of [ heading, footer ] ) {
            // Geração do texto
            section.content = new PIXI.BitmapText( section == heading ? card.content.title : card.content.subtitle, front.textStyle );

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

        // Monta verso da carta
        function makeBack() {
          // Identificadores
          var back = this.back = new PIXI.Container();

          // Plano de fundo
          back.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'card-back-circle' ] );

          // Inserção dos componentes
          back.addChild( back.background );
        }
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
