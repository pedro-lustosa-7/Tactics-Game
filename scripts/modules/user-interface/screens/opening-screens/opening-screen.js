// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const OpeningScreen = function ( config = {} ) {
  // Iniciação de propriedades
  OpeningScreen.init( this );

  // Superconstrutor
  m.GameScreen.call( this, config );

  // Configurações pós-superconstrutor

  /// Eventos

  //// Para configurar entrada da tela
  m.events.screenChangeEnd.enter.add( this, OpeningScreen.setupScreenEntering );
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  OpeningScreen.init = function ( openingScreen ) {
    // Chama 'init' ascendente
    m.GameScreen.init( openingScreen );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( openingScreen instanceof OpeningScreen );

    // Atribuição de propriedades iniciais

    /// Nome
    openingScreen.name = 'opening-screen';

    /// Plano de fundo
    openingScreen.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'dummy-background' ] );

    /// Música
    openingScreen.soundTrack = m.assets.audios.soundTracks[ 'the-sea-captain-and-the-mermaid' ];

    /// Menu
    openingScreen.menu = {};

    // Atribuição de propriedades de 'menu'
    let menu = openingScreen.menu;

    /// Seções
    menu.sections = {};

    /// Estilo dos textos do menu
    menu.textStyle = new PIXI.TextStyle( {
      fontFamily: m.assets.fonts.sourceSansPro.default.name, fontSize: 38, padding: m.assets.fonts.padding, fill: 'white', dropShadow: true,
      dropShadowBlur: 3, dropShadowDistance: 4
    } );

    // Atribuição de propriedades de 'menu.sections'
    let menuSections = menu.sections;

    /// Aprender
    menuSections.learn = {
      // Título
      caption: 'Aprender',
      // Submenus
      sections: {
        // Manual
        manual: {
          // Título
          caption: 'Manual',
          // Ação ao se clicar
          action: () => window.open( '/rulebook/', 'tactics-rulebook' )
        },
        // Vídeos
        videos: {
          // Título
          caption: 'Vídeos',
          // Ação ao se clicar
          action: () => false
        },
        // Voltar
        previous: {
          // Título
          caption: 'Voltar'
        }
      }
    };

    /// Jogar
    menuSections.play = {
      // Título
      caption: 'Jogar',
      // Ação ao se clicar
      action: () => m.GameScreen.change( new m.BoardScreen() )
    };

    /// Baralhos
    menuSections.decks = {
      // Título
      caption: 'Baralhos',
      // Submenus
      sections: {
        // Visualizar
        view: {
          // Título
          caption: 'Visualizar',
          // Ação ao se clicar
          action: () => m.GameScreen.change( new m.DeckViewingScreen() )
        },
        // Montar
        build: {
          // Título
          caption: 'Montar',
          // Ação ao se clicar
          action: () => m.GameUser.current.decks.length < 16 ?
            m.GameScreen.change( new m.DeckBuildingScreen() ) :
            new m.AlertModal( {
              text: `Alcançaste o limite de baralhos montados. Para montares um novo, antes deves remover um antigo, através da tela de visualização de baralhos.`
            } ).insert()
        },
        // Voltar
        previous: {
          // Título
          caption: 'Voltar'
        }
      }
    };

    /// Configurações
    menuSections.config = {
      // Título
      caption: 'Configurações',
      // Submenus
      sections: {
        // Idioma do jogo
        gameLanguage: {
          // Título
          caption: 'Idioma',
          sections: {
            // Inglês
            english: {
              // Título
              caption: 'Inglês',
              // Ação ao se clicar
              action: () => m.languages.change( 'en' )
            },
            // Português
            portuguese: {
              // Título
              caption: 'Português',
              // Ação ao se clicar
              action: () => m.languages.change( 'pt' )
            },
            // Voltar
            previous: {
              // Título
              caption: 'Voltar'
            }
          }
        },
        // Atalho de telas
        keyboardShortcuts: {
          // Título
          caption: 'Atalhos',
          // Ação ao se clicar
          action: () => OpeningScreen.showScreensShortcuts()
        },
        // Voltar
        previous: {
          // Título
          caption: 'Voltar'
        }
      }
    };
  }
}

/// Propriedades do protótipo
OpeningScreen.prototype = Object.create( m.GameScreen.prototype, {
  // Construtor
  constructor: { value: OpeningScreen }
} );

// Métodos não configuráveis de 'OpeningScreen'
Object.defineProperties( OpeningScreen, {
  // Configura entrada da tela
  setupScreenEntering: {
    value: function () {
      // Identificadores
      var { menu } = this;

      // Monta seções do menu
      OpeningScreen.setMenuSections.call( this, menu );

      // Torna contedor do menu principal visível
      menu.container.visible = true;
    }
  },
  // Monta seção do menu
  setMenuSections: {
    value: function ( sectionsMenu, superMenu ) {
      // Identificadores
      var { background, menu: { textStyle } } = this,
          { sections } = sectionsMenu,
          menuContainer = sectionsMenu.container = new PIXI.Container(),
          marginTop = 0;

      // Configurações do contedor do menu

      /// Posicionamento
      menuContainer.position.set( 40, background.height * .25 );

      /// Visibilidade
      menuContainer.visible = false;

      /// Inserção na tela
      background.addChild( menuContainer );

      // Itera por seções do menu
      for( let sectionName in sections ) {
        // Identificadores
        let section = sections[ sectionName ];

        // Se aplicável, captura supermenu da seção
        if( superMenu ) section.superMenu = superMenu;

        // Criação do objeto de texto
        section.caption = new PIXI.Text( section.caption, textStyle );

        // Configurações do texto

        /// Inserção no contedor do menu
        menuContainer.addChild( section.caption );

        /// Posicionamento vertical
        section.caption.y = marginTop;

        /// Interatividade
        section.caption.buttonMode = section.caption.interactive = true;

        /// Eventos

        //// Para caso seção tenha uma ação predefinida
        if( section.action ) {
          // Evento para emissão do som de avançar
          section.caption.addListener( 'click', () => m.assets.audios.soundEffects[ 'click-next' ].play() );

          // Evento para sua ação
          section.caption.addListener( 'click', section.action );
        }

        //// Para caso seção tenha subseções
        else if( section.sections ) {
          // Evento para emissão do som de avançar
          section.caption.addListener( 'click', () => m.assets.audios.soundEffects[ 'click-next' ].play() );

          // Evento para navegar para seu submenu
          section.caption.addListener( 'click', OpeningScreen.toNextMenu, section );
        }

        //// Para caso nenhuma das outras opções seja válida
        else {
          // Evento para emissão do som de retroceder
          section.caption.addListener( 'click', () => m.assets.audios.soundEffects[ 'click-previous' ].play() );

          // Evento para navegar para seu supermenu
          section.caption.addListener( 'click', OpeningScreen.toPreviousMenu, section );
        }

        // Caso seção tenha subseções, monta-as
        if( section.sections ) OpeningScreen.setMenuSections.call( this, section, sectionsMenu );

        // Incrementa margem
        marginTop += section.caption.height + 20;
      }
    }
  },
  // Avança para um submenu
  toNextMenu: {
    value: function () {
      // Oculta menu atual
      this.caption.parent.visible = false;

      // Exibe menu da seção clicada
      this.container.visible = true;
    }
  },
  // Avança para um supermenu
  toPreviousMenu: {
    value: function () {
      // Oculta menu atual
      this.caption.parent.visible = false;

      // Exibe supermenu
      this.superMenu.container.visible = true;
    }
  },
  // Mostra atalhos de telas que os têm
  showScreensShortcuts: {
    value: function () {
      // Identificadores
      var screensSet = [ m.BoardScreen, m.DeckViewingScreen, m.DeckBuildingScreen ],
          modalsSet = [];

      // Itera por construtores de tela aplicáveis
      for( let constructor of screensSet ) {
        // Captura tabela de atalhos do construtor alvo
        let shortcutsTable = m.GameScreen.getScreenShortcuts( constructor ),
            tableCaption = shortcutsTable.sections.heading.caption,
            navigationArrows = {
              previous: new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.arrow ] ),
              next: new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.arrow ] )
            },
            alertModal = new m.AlertModal( {
              contentWidth: shortcutsTable.width,
              component: shortcutsTable,
              action: removeModalsSet
            } ),
            arrowsMarginX = 12;

        // Configurações das setas de navegação
        for( let type in navigationArrows ) {
          // Identificadores
          let arrow = navigationArrows[ type ];

          // Tamanho
          arrow.scale.set( .2 );

          // Âncoras
          arrow.anchor.set( .5 );

          // Interatividade
          arrow.buttonMode = arrow.interactive = true;

          // Inserção na célula de título da tabela de atalhos alvo
          tableCaption.addChild( arrow );

          // Posicionamento vertical
          arrow.y = tableCaption.bitmap.y + tableCaption.bitmap.height * .5;
        }

        // Rotaciona seta de navegação posterior
        navigationArrows.next.angle = 180;

        // Posiciona horizontalmente setas de navegação

        /// Anterior
        navigationArrows.previous.x = tableCaption.bitmap.x - navigationArrows.previous.width * .5 - arrowsMarginX;

        /// Posterior
        navigationArrows.next.x = tableCaption.bitmap.x + tableCaption.bitmap.width + arrowsMarginX;

        // Captura modal com tabela de atalhos
        modalsSet.push( alertModal );

        // Eventos

        /// Para emissão do som de retroceder
        navigationArrows.previous.addListener( 'click', () => m.assets.audios.soundEffects[ 'click-previous' ].play() );

        /// Para emissão do som de avançar
        navigationArrows.next.addListener( 'click', () => m.assets.audios.soundEffects[ 'click-next' ].play() );

        /// Para navegação para modal anterior do conjunto de modais
        navigationArrows.previous.addListener( 'click', () => changeInsertedModal( -1 ) );

        /// Para navegação para modal posterior do conjunto de modais
        navigationArrows.next.addListener( 'click', () => changeInsertedModal( 1 ) );
      }

      // Mostra primeira modal com tabela de atalhos
      modalsSet[ 0 ].insert();

      // Funções

      /// Altera modal inserida na tela
      function changeInsertedModal( amount ) {
        // Identificadores
        var insertedModal = modalsSet.find( modal => m.app.pixi.stage.children.includes( modal ) ),
            targetModal = modalsSet.oCycle( modalsSet.indexOf( insertedModal ) + amount );

        // Validação
        if( m.app.isInDevelopment ) m.oAssert( insertedModal );

        // Remove da tela modal atualmente inserida
        m.app.pixi.stage.removeChild( insertedModal );

        // Adiciona à tela modal alvo
        m.app.pixi.stage.addChild( targetModal );
      }

      /// Remove conjunto de modais com tabelas de atalhos
      function removeModalsSet() {
        // Identificadores
        var insertedModal = modalsSet.find( modal => m.app.pixi.stage.children.includes( modal ) );

        // Validação
        if( m.app.isInDevelopment ) m.oAssert( insertedModal );

        // Destrói modais que não a atualmente na tela
        for( let modal of modalsSet )
          if( modal != insertedModal ) modal.destroy( { children: true } );

        // Remove da tela modal lá inserida
        insertedModal.remove();

        // Limpa arranjo de modais
        modalsSet = [];
      }
    }
  }
} );
