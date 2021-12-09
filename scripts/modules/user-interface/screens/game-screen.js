// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameScreen = function () {
  // Validação
  if( m.app.isInDevelopment ) m.oAssert( this.name );

  // Superconstrutor
  PIXI.Container.call( this );

  // Configurações da tela

  /// Plano de fundo
  if( this.background ) {
    // Medidas
    for( let size of [ 'width', 'height' ] ) this.background[ size ] = m.app.pixi.screen[ size ];

    // Inserção do elemento
    this.addChildAt( this.background, 0 );
  }

  /// Interatividade
  this.interactive = true;

  /// Filtros
  this.filters = [];

  /// Eventos

  //// Para início da música
  this.soundTrack?.addEventListener( 'canplaythrough', this.playSoundtrack );

  //// Para repetição da música
  this.soundTrack?.addEventListener( 'ended', this.replaySoundtrack );
}

/// Propriedades do construtor
defineProperties: {
  // Tela atual
  GameScreen.current = null;

  // Iniciação de propriedades
  GameScreen.init = function ( gameScreen ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( gameScreen instanceof GameScreen );

    // Atribuição de propriedades iniciais

    /// Nome
    gameScreen.name = '';

    /// Plano de fundo
    gameScreen.background = null;

    /// Música
    gameScreen.soundTrack = null;

    /// Molduras
    gameScreen.frames = [];

    /// Transita para dentro da tela
    gameScreen.enter = function () {
      // Não executa função se já se estiver em alguma tela
      if( GameScreen.current ) return false;

      // Sinaliza início da entrada da tela
      m.events.screenChangeStart.enter.emit( gameScreen );

      // Exibe tela
      m.app.pixi.stage.addChild( gameScreen );

      // Define tela como a atual
      GameScreen.current = gameScreen;

      // Executa música da tela
      gameScreen.playSoundtrack();

      // Sinaliza fim da entrada da tela
      m.events.screenChangeEnd.enter.emit( gameScreen );
    }

    /// Transita para fora da tela
    gameScreen.leave = function () {
      // Não executa função se tela não for a atual
      if( GameScreen.current != gameScreen ) return false;

      // Sinaliza início da saída da tela
      m.events.screenChangeStart.leave.emit( gameScreen );

      // Remove eventos da música da tela

      /// Início da música
      this.soundTrack?.removeEventListener( 'canplaythrough', this.playSoundtrack );

      /// Repetição da música
      this.soundTrack?.removeEventListener( 'ended', this.replaySoundtrack );

      // Encerra música da tela, se aplicável
      if( gameScreen.soundTrack ) gameScreen.soundTrack.currentTime = gameScreen.soundTrack.duration - .01;

      // Remove tela
      m.app.pixi.stage.removeChild( gameScreen );

      // Remove condição de tela atual
      GameScreen.current = null;

      // Sinaliza fim da saída da tela
      m.events.screenChangeEnd.leave.emit( gameScreen );

      // Destrói tela
      gameScreen.destroy( { children: true } );

      // Nulifica tela
      gameScreen = null;
    }

    /// Inicia música da tela
    gameScreen.playSoundtrack = function () {
      // Apenas inicia música caso navegador estime que ela possa ser executada sem interrupções
      if( gameScreen.soundTrack?.readyState >= 4 && GameScreen.current == gameScreen ) gameScreen.soundTrack.play();
    }

    /// Após certo período, repete música da tela
    gameScreen.replaySoundtrack = function () {
      // Programa repetição da música
      setTimeout( this.playSoundtrack, 60000 );
    }
  }

  // Transita para a tela inicial
  GameScreen.begin = function () {
    // Define tela inicial
    var firstScreen = new m.LoadingScreen();

    // Entra em tela inicial
    return firstScreen.enter();
  }

  // Transita para uma nova tela
  GameScreen.change = function ( newScreen ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( newScreen instanceof GameScreen );

    // Não executa função se nova tela já for a atual
    if( this.current == newScreen ) return false;

    // Sai da tela atual
    this.current.leave();

    // Entra na nova tela
    newScreen.enter();

    // Caso ambiente seja o de desenvolvimento, salva tela atual em um identificador global
    if( m.app.isInDevelopment ) window.gameScreen = m.GameScreen.current;

    // Retorna nova tela
    return newScreen;
  }
}

/// Propriedades do protótipo
GameScreen.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: GameScreen }
} );
