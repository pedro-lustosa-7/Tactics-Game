/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Base do módulo
export const openingScreen = new m.GameScreen( { name: 'opening-screen' } );

// Propriedades iniciais
Object.defineProperties( openingScreen, {
  init: {
    value: function () {
      // Componentes da tela
      var background = this.background = m.assets.sprites.find( sprite => sprite.name == 'opening-background' ),
          soundTrack = this.soundTrack = m.assets.audios.soundTracks.find( soundTrack => soundTrack.dataset.name == 'the-sea-captain-and-the-mermaid' ),
          nextMenuSound = m.assets.audios.soundEffects.find( soundEffect => soundEffect.dataset.name == 'click-1' ),
          previousMenuSound = m.assets.audios.soundEffects.find( soundEffect => soundEffect.dataset.name == 'click-2' );

      // Definição dos menus
      var menuContainers = this.menuContainers =
        ( function () {
          // Texto dos menus
          var menuTexts = [ 'Aprender', 'Jogar', 'Baralhos', 'Configurações' ],
              menuTextStyle = new PIXI.TextStyle( {
                fontFamily: m.data.fonts.defaultFamily, fontSize: 38, padding: m.data.fonts.defaultPadding, fill: 'white', dropShadow: true, dropShadowBlur: 3,
                dropShadowDistance: 4
              } ),
              menuContainers = [];

          // Submenus
          menuTexts[ 'Aprender' ] = [ 'Tutorial', 'Manual', 'Voltar' ];
          menuTexts[ 'Baralhos' ] = [ 'Clássicos', 'Expandidos', 'Voltar' ];
          menuTexts[ 'Configurações' ] = [ 'Jogabilidade', 'Busca de partidas', 'Áudio', 'Voltar' ];

          // Geração dos elementos do menu
          setMenuOptions( menuTexts );

          // Eventos de cada opção
          for( let container of menuContainers ) {
            let options = Array.from( container.children );

            for( let option of options ) {
              // Opções que levam a submenus
              if( menuTexts[ option.text ] ) {
                option.addListener( 'click', toNextMenu );
                continue;
              }
              // Opções que levam a supermenus
              if( option.text == 'Voltar' ) {
                option.addListener( 'click', toPreviousMenu );
                continue;
              }
              // Opções que realizam outras ações
              option.addListener( 'click', () => nextMenuSound?.play() );

              switch( option.text ) {
                case 'Jogar':
                  option.addListener( 'click', () => m.GameScreen.change( m.boardScreen ) );
                  break;
              }
            }
          }

          // Captura dos menus
          return menuContainers;

          // Gera opções do menu
          function setMenuOptions( texts ) {
            var menuContainer = new PIXI.Container(),
                marginTop = 0;

            // Captura o texto da opção que levou ao menu atual
            menuContainer.superOption = menuTexts.find( text => menuTexts[text] && menuTexts[text][0] == texts[0] );

            // Gera opções e configura propriedades em comum entre elas
            for( let key in texts ) {
              let text = texts[key];

              if( Array.isArray( text ) ) {
                setMenuOptions( text );
                continue;
              }

              let option = new PIXI.Text( text, menuTextStyle );

              option.buttonMode = option.interactive = true;
              option.y = marginTop;
              marginTop += option.height + 20;

              menuContainer.addChild( option );
            }

            // Configurações dos menus
            menuContainer.position.set( 40, m.app.screen.height * .25 );
            menuContainer.cacheAsBitmap = true;

            menuContainers.push( menuContainer );
          };

          // Avança para um submenu
          function toNextMenu() {
            var subMenu = menuContainers.find( container => this.text == container.superOption );

            nextMenuSound?.play();

            openingScreen.removeChild( this.parent );
            openingScreen.addChild( subMenu );
          }
          // Avança para um supermenu
          function toPreviousMenu() {
            var superMenu = menuContainers.find( container => Array.from( container.children ).some( option => option.text == this.parent.superOption ) );

            previousMenuSound?.play();

            openingScreen.removeChild( this.parent );
            openingScreen.addChild( superMenu );
          }
        } )();

      // Menu de opções mais anterior
      menuContainers.root = this.menuContainers.find( menuContainer => !menuContainer.superOption );

      // Configurações do plano de fundo
      background.width = m.app.screen.width;
      background.height = m.app.screen.height;
      this.addChild( background );

      // Chama init do protótipo
      m.GameScreen.prototype.init.call( this );
    },
    enumerable: true
  },
  enter: {
    value: function () {
      // Inseri menu de opções mais anterior
      this.addChild( this.menuContainers.root );

      // Chama enter do protótipo
      m.GameScreen.prototype.enter.call( this );
    },
    enumerable: true
  }
} );
