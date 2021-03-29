// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameScreen = function () {
  // Superconstrutor
  PIXI.Container.call( this );

  // Configurações da tela

  /// Interatividade
  this.interactive = true;
}

/// Propriedades do construtor
Object.defineProperties( GameScreen, {
  // Retorna tela atual
  current: {
    value: null, writable: true, enumerable: true
  },
  // Inicia objeto
  init: {
    value: function() {
      // Tela inicial
      var firstScreen = m.loadingScreen;

      // Transita para tela inicial
      firstScreen.init();
      m.app.pixi.stage.addChild( firstScreen );

      // Captura tela inicial
      this.current = firstScreen;
    },
    enumerable: true
  },
  // Muda tela para uma nova
  change: {
    value: function( newScreen ) {
      // Verifica se nova tela já é tela atual
      if( this.current == newScreen ) return console.warn( `Current screen already is ${ newScreen.name }.` );

      // Verifica se já executou iniciação da nova tela
      if( !newScreen.initialized ) newScreen.init();

      // Sai da tela atual
      this.current.leave();
      m.app.pixi.stage.removeChild( this.current );

      // Atualiza tela atual
      this.current = newScreen;

      // Entra na nova tela
      newScreen.enter();
      m.app.pixi.stage.addChild( newScreen );
    },
    enumerable: true
  }
} );

/// Propriedades do protótipo
GameScreen.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: {
    value: GameScreen
  },
  // Nome da tela
  name: {
    value: '', writable: true, enumerable: true
  },
  // Sinaliza se deve ou não chamar método init
  initialized: {
    value: false, writable: true, enumerable: true
  },
  // A ser chamado quando for usado pela primeira vez
  init: {
    value: function () {
      // Eventos do aúdio
      this.soundTrack?.addEventListener( 'canplaythrough', this.playSoundtrack.bind( this ) );
      this.soundTrack?.addEventListener( 'ended', () => setTimeout( this.playSoundtrack.bind( this ), 60000 ) );

      // Objeto agora iniciado
      return this.initialized = true;
    },
    writable: true, enumerable: true
  },
  // A ser chamado quando se transitar para dentro da tela
  enter: {
    value: function () {
      // Executa música da tela
      this.playSoundtrack();
    },
    writable: true, enumerable: true
  },
  // A ser chamado quando se transitar para fora da tela
  leave: {
    value: function () {
      // Encerra música da tela
      if( this.soundTrack ) this.soundTrack.currentTime = this.soundTrack.duration - .01;
    },
    writable: true, enumerable: true
  },
  // Controla execução da música da tela
  playSoundtrack: {
    value: function () {
      if( this.soundTrack?.readyState >= 4 && GameScreen.current == this ) this.soundTrack.play();
    },
    writable: true, enumerable: true
  }
} );
