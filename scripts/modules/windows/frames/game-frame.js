// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameFrame = function ( config ) {
  // Iniciação de propriedades
  GameFrame.init( this );

  // Identificadores
  var [ name, parent, substitute ] = [ config.name, config.parent, config.substitute ],
      y = config.y ?? substitute.y ?? 0,
      height = config.height ?? substitute.height;

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( name && parent && height );

  // Superconstrutor
  PIXI.Graphics.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome, substituto
  for( let configName of [ 'name', 'substitute' ] ) this[ configName ] = config[ configName ] || this[ configName ];

  /// Tipo

  //// Para molduras em róis
  if( parent instanceof m.Pool ) this.type = 'poolFrame'

  //// Para molduras em campos
  else if( parent instanceof m.Field ) this.type = 'fieldFrame';

  /// Posição vertical
  this.y = y;

  /// Atividade
  if( this.name == '1' ) this.isActive = true;

  // Configurações da moldura

  /// Geração
  this.lineStyle( 1, 0xFFFFFF, 1, 0 );
  this.beginFill( 0x000000 );
  this.drawRect( 0, 0, parent.width, height );
  this.endFill();

  /// Oculta moldura caso seu substituto esteja visível
  if( this.substitute?.visible ) this.visible = false;

  /// Inseri moldura na tela
  parent.addChild( this );
}

/// Propriedades do construtor
Object.defineProperties( GameFrame, {
  // Iniciação de propriedades
  init: {
    value: function ( frame ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( frame instanceof GameFrame );

      // Atribuição de propriedades iniciais

      /// Nome
      frame.name = '';

      /// Tipo
      frame.type = 'fieldFrame';

      /// Elemento a aparacer no lugar da moldura, caso ela esteja oculta
      frame.substitute = null;

      /// Indica se moldura está ativa
      frame.isActive = false;

      /// Conteúdo atualmente exibido pela moldura
      frame.content = null;

      /// Exibe moldura
      frame.show = function () {
        // Oculta elemento substituto da moldura, se aplicável
        if( this.substitute ) this.substitute.visible = false;

        // Exibe moldura
        this.visible = true;

        // Retorna moldura
        return this;
      }

      /// Oculta moldura
      frame.hide = function () {
        // Oculta moldura
        this.visible = false;

        // Exibe elemento substituto da moldura, se aplicável
        if( this.substitute ) this.substitute.visible = true;

        // Retorna moldura
        return this;
      }

      /// Alterna exibição da moldura
      frame.toggle = function () {
        // Alternação da exibição de moldura
        return this.visible ? this.hide() : this.show();
      }

      /// Alterna conteúdo visível na área de informações da moldura entre o de dados da carta e o passado no argumento
      frame.toggleVisibleInfoComponent = function ( componentName ) {
        // Apenas executa função se em moldura existir um conteúdo
        if( !this.content ) return false;

        // Identificadores
        var component = this.content.info[ componentName ],
            visibleComponent = this.content.info.bodyComponents.find( component => component.visible );

        // Validação
        if( m.gameWindow.developmentEnv ) m.oAssert( [ 'command', 'cardFlavor' ].includes( componentName ) );

        // Se aplicável, omite componente atualmente visível caso não tenha relação com os alvos da troca de visibilidade
        if( ![ componentName, 'cardData' ].includes( visibleComponent.name ) ) visibleComponent.visible = false;

        // Troca visibilidade entre componente alvo e o de dados da carta
        [ component.visible, this.content.info.cardData.visible ] = component.visible ? [ false, true ] : [ true, false ];

        // Retorna moldura
        return this;
      }

      /// Exibe na moldura conteúdo de uma carta
      frame.showCardContent = function ( card ) {
        // Identificadores
        var displayCard = new PIXI.Container();

        // Validação
        if( m.gameWindow.developmentEnv ) m.oAssert( card instanceof m.Card );

        // Remoção do conteúdo atualmente exibido

        /// Remove conteúdo da moldura
        if( this.content ) this.removeChild( this.content );

        /// Remove relação entre conteúdo e moldura
        this.content = null;

        // Configurações da carta a ser exibida

        /// Atributos

        //// Base
        [ displayCard.body, displayCard.info ] = [ card.body.build.call( {}, true ), new PIXI.Container() ];

        //// Para o controle da visibilidade das seções da carta
        displayCard.body.updateSectionsVisibility = card.body.updateSectionsVisibility;

        //// Para captura dos componentes no corpo da área de informações
        displayCard.info.bodyComponents = [];

        //// Componentes da área de informações
        for( let componentName of [ 'heading', 'command', 'cardData', 'cardFlavor' ] ) {
          // Cria e inseri componente
          displayCard.info[ componentName ] = displayCard.info.addChild( new PIXI.Container() );

          // Nomeia componente
          displayCard.info[ componentName ].name = componentName;

          // Cria objeto de seções do componente
          displayCard.info[ componentName ].sections = {};

          // Inseri componente na lista de componentes do corpo da área de informações, se aplicável
          if( componentName != 'heading' ) displayCard.info.bodyComponents.push( displayCard.info[ componentName ] );
        }

        /// Interação de componentes
        displayCard.body.front.interactive = true;

        /// Inserção de elementos
        displayCard.addChild( displayCard.body.front, displayCard.info );

        // Elaboração do conteúdo a ser exibido

        /// Redimensionamento da imagem
        card.toSize.call( displayCard, this.type );

        /// Adição de seções a área de informações

        //// Título
        displayCard.info.heading.sections.title = displayCard.info.heading.addChild( card.content.buildTitle() );

        //// Comando
        if( m.GameScreen.current == m.boardScreen ) {
          let commander = card.deck.owner.decks.gameDeck.cards.commander,
              build = commander.content.stats.command.build( commander );

          // Seção dos tipos primitivos
          displayCard.info.command.sections.primitiveType = displayCard.info.command.addChild( build.next().value );

          // Seção da raça
          displayCard.info.command.sections.race = displayCard.info.command.addChild( build.next().value );

          // Seção do tipo de cargo
          displayCard.info.command.sections.roleType = displayCard.info.command.addChild( build.next().value );

          // Seção do nível de experiência
          displayCard.info.command.sections.experienceLevel = displayCard.info.command.addChild( build.next().value );
        }

        //// Atributos
        if( card.content.stats?.attributes )
          displayCard.info.cardData.sections.attributes = displayCard.info.cardData.addChild( card.content.stats.attributes.build() );

        //// Luta
        if( card.content.stats?.combativeness?.fighting )
          displayCard.info.cardData.sections.fighting = displayCard.info.cardData.addChild( card.content.stats.combativeness.fighting.build() );

        //// Canalização
        if( card.content.stats?.combativeness?.channeling )
          displayCard.info.cardData.sections.channeling = displayCard.info.cardData.addChild( card.content.stats.combativeness.channeling.build() );

        //// Epígrafe
        displayCard.info.cardFlavor.sections.epigraph = displayCard.info.cardFlavor.addChild(
          card.content.buildEpigraph( this.width - ( displayCard.body.front.getBounds().width + 30 ) )
        );

        //// Crédito pela ilustração da carta
        if( this.type == 'fieldFrame' )
          displayCard.info.cardFlavor.sections.artistInfo = displayCard.info.cardFlavor.addChild( m.data.buildArtistInfo( card.content.image ) );

        /// Ajustes em área de informações segundo moldura
        switch( this.type ) {
          case 'poolFrame':
            // Redimensiona área de informações
            displayCard.info.scale.set( 1.5 );
            break;
          case 'fieldFrame':
        }

        /// Posicionamentos

        //// Do contedor da área de informações
        displayCard.info.position.set( displayCard.body.front.width + 10, 0 );

        //// Dos componetes no corpo da área de informações
        for( let component of displayCard.info.bodyComponents ) {
          // Identificadores
          let sections = Object.values( component.sections ),
              marginY = 14;

          // Posicionamento
          component.y = displayCard.info.heading.y + displayCard.info.heading.height + marginY;

          // Itera por seções do componente alvo
          for( let i = 0; i < sections.length; i++ ) {
            // Captura última seção
            let previousSection = sections[ i - 1 ];

            // Posiciona seção atual
            sections[i].position.y = previousSection ? previousSection.position.y + previousSection.height + marginY : 0;
          }

          // Oculta componentes outros que o de nome 'cardData'
          if( component.name != 'cardData' ) component.visible = false;
        }

        //// Da carta a ser exibida
        displayCard.position.set( this.width * .015, this.height * .5 - displayCard.height * .5 );

        //// Da seção de informações do artista, se existente
        if( displayCard.info.cardFlavor.sections.artistInfo ) {
          let artistInfo = displayCard.info.cardFlavor.sections.artistInfo;

          artistInfo.y = this.height - displayCard.y * 2 - displayCard.info.cardFlavor.y - artistInfo.height;
        }

        // Relaciona conteúdo da moldura com a carta
        this.content = displayCard;

        // Inseri na moldura a carta
        this.addChild( this.content );

        // Adiciona evento para exibição de seção temática da carta via o mouse
        this.content.body.front.addListener( 'mouseover', function() {
          // Identificadores
          var visibleComponent = frame.content.info.bodyComponents.find( component => component.visible ),
              cardFlavor = frame.content.info.cardFlavor;

          // Não executa função caso componente já esteja visível
          if( cardFlavor == visibleComponent ) return;

          // Adiciona evento para restaurar visibilidade de componente atualmente visível após saída do mouse
          frame.content.body.front.once( 'mouseout', resetVisibleComponent );

          // Troca visibilidade entre 'cardFlavor' e 'visibleComponent'
          return [ visibleComponent.visible, cardFlavor.visible ] = [ false, true ];

          // Restaura visibilidade do componente originalmente visível no corpo da área de informações
          function resetVisibleComponent() {
            // Não executa função caso componente visível não seja mais o da temática da carta
            if( !cardFlavor.visible ) return;

            // Restauração da visibilidade
            return [ cardFlavor.visible, visibleComponent.visible ] = [ false, true ];
          }
        } );

        window.frame = this;
        window.frameContent = this.content;
        window.cardImage = displayCard.body.front;
        window.cardInfo = displayCard.info;
        window.cardHeading = displayCard.info.heading;
        window.cardCommand = displayCard.info.command;
        window.cardData = displayCard.info.cardData;
        window.cardFlavor = displayCard.info.cardFlavor;

        // Retorna moldura
        return this;
      }
    }
  },
  // Altera moldura ativa
  changeActiveFrame: {
    value: function( newActiveFrame ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( m.GameScreen.current.frames.includes( newActiveFrame ) );

      // Captura moldura ativa atual
      var activeFrame = m.GameScreen.current.frames.find( frame => frame.isActive );

      // Desativa moldura ativa atual
      if( activeFrame ) activeFrame.isActive = false;

      // Ativa moldura alvo
      newActiveFrame.isActive = true;

      // Retorna nova moldura ativa
      return newActiveFrame;
    }
  },
  // Transfere alvo para moldura ativa
  showCardContent: {
    value: function () {
      // Captura moldura ativa
      var activeFrame = m.GameScreen.current.frames?.find( frame => frame.isActive );

      // Chama função homônima da moldura ativa
      return activeFrame?.showCardContent( this ) || false;
    }
  }
} );

/// Propriedades do protótipo
GameFrame.prototype = Object.create( PIXI.Graphics.prototype, {
  // Construtor
  constructor: { value: GameFrame }
} );
