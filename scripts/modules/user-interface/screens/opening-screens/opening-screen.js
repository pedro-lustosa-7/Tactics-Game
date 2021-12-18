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
  m.events.screenChangeEnd.enter.add( this, setupScreenEntering );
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
    openingScreen.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'opening-background' ] );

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
          action: () => false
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
        // Teclas de atalho
        keyboardShortcuts: {
          // Título
          caption: 'Teclas de Atalho',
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
  }
}

/// Propriedades do protótipo
OpeningScreen.prototype = Object.create( m.GameScreen.prototype, {
  // Construtor
  constructor: { value: OpeningScreen }
} );

// Funções

/// Configura entrada da tela
function setupScreenEntering() {
  // Identificadores
  var { menu } = this;

  // Monta seções do menu
  setMenuSections.call( this, menu );

  // Torna contedor do menu principal visível
  menu.container.visible = true;
}

/// Monta seção do menu
function setMenuSections( sectionsMenu, superMenu ) {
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
      section.caption.addListener( 'click', toNextMenu, section );
    }

    //// Para caso nenhuma das outras opções seja válida
    else {
      // Evento para emissão do som de retroceder
      section.caption.addListener( 'click', () => m.assets.audios.soundEffects[ 'click-previous' ].play() );

      // Evento para navegar para seu supermenu
      section.caption.addListener( 'click', toPreviousMenu, section );
    }

    // Caso seção tenha subseções, monta-as
    if( section.sections ) setMenuSections.call( this, section, sectionsMenu );

    // Incrementa margem
    marginTop += section.caption.height + 20;
  }
}

/// Avança para um submenu
function toNextMenu() {
  // Oculta menu atual
  this.caption.parent.visible = false;

  // Exibe menu da seção clicada
  this.container.visible = true;
}

/// Avança para um supermenu
function toPreviousMenu() {
  // Oculta menu atual
  this.caption.parent.visible = false;

  // Exibe supermenu
  this.superMenu.container.visible = true;
}
