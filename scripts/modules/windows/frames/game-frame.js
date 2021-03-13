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

      /// Exibe na moldura conteúdo de uma carta
      frame.showCardContent = function ( card ) {
        // Identificadores
        var [ displayCard, infoSections ] = [ new PIXI.Container(), [] ];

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

        /// Inserção de elementos
        displayCard.addChild( displayCard.body.front, displayCard.info );

        // Elaboração do conteúdo a ser exibido

        /// Redimensionamento da imagem
        card.toSize.call( displayCard, this.type );

        /// Adição de seções ao contedor de informações

        //// Título
        infoSections.push( displayCard.info.title = displayCard.info.addChild( card.content.buildTitle() ) );

        //// Comando
        if( card.content.stats?.command )
          infoSections.push( displayCard.info.command = displayCard.info.addChild( card.content.stats.command.build( card ) ) );

        //// Atributos
        if( card.content.stats?.attributes )
          infoSections.push( displayCard.info.attributes = displayCard.info.addChild( card.content.stats.attributes.build() ) );

        //// Luta
        if( card.content.stats?.combativeness?.fighting )
          infoSections.push( displayCard.info.fighting = displayCard.info.addChild( card.content.stats.combativeness.fighting.build() ) );

        //// Canalização
        if( card.content.stats?.combativeness?.channeling )
          infoSections.push( displayCard.info.channeling = displayCard.info.addChild( card.content.stats.combativeness.channeling.build() ) );

        //// Seções segundo tipo da moldura
        switch( this.type ) {
          case 'poolFrame':
            displayCard.info.scale.set( 1.5 );
            break;
          case 'fieldFrame':
        }

        /// Posicionamento das seções de informações

        //// Contedor
        displayCard.info.position.set( displayCard.body.front.width + 10, 0 );

        //// Outas seções
        for( let i = 1, marginTop = 15; i < infoSections.length; i++ ) {
          // Captura última seção
          let previousSection = infoSections[ i - 1 ];

          // Posiciona seção atual
          infoSections[i].position.y = previousSection.position.y + previousSection.height + marginTop;
        }

        // Inserção da carta a ser exibida

        /// Posicionamento
        displayCard.position.set( this.width * .015, this.height * .5 - displayCard.height * .5 );

        /// Relaciona conteúdo da moldura com a carta
        this.content = displayCard;

        /// Inseri na moldura a carta
        this.addChild( this.content );

        window.frame = this;
        window.frameContent = this.content;
        window.cardImage = displayCard.body.front;
        window.cardInfo = displayCard.info;
        window.cardTitle = displayCard.info.title;
        window.cardAttributes = displayCard.info.attributes;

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
