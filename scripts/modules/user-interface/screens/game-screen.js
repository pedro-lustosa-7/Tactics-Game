// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameScreen = function ( config = {} ) {
  // Validação
  if( m.app.isInDevelopment ) m.oAssert( this.name );

  // Superconstrutor
  PIXI.Container.call( this );

  // Configurações pós-superconstrutor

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

  /// Se necessário, recarrega eventual música da tela, de modo a evitar gargalo em seu 'readyState', observado no Firefox
  if( this.soundTrack?.readyState < 3 ) this.soundTrack.load();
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
      m.events.screenChangeStart.enter.emit( this );

      // Exibe tela
      m.app.pixi.stage.addChild( this );

      // Define tela como a atual
      GameScreen.current = this;

      // Executa música da tela
      this.playSoundtrack();

      // Sinaliza fim da entrada da tela
      m.events.screenChangeEnd.enter.emit( this );
    }

    /// Transita para fora da tela
    gameScreen.leave = function () {
      // Não executa função se tela não for a atual
      if( GameScreen.current != this ) return false;

      // Sinaliza início da saída da tela
      m.events.screenChangeStart.leave.emit( this );

      // Para caso esteja visível, oculta barra de notificações
      m.noticeBar.hide();

      // Remove modal no canvas, se existente
      m.app.pixi.stage.children.find( child => child instanceof m.GameModal )?.remove();

      // Encerra música da tela, se aplicável
      if( this.soundTrack ) this.soundTrack.currentTime = this.soundTrack.duration - .01;

      // Remove tela
      m.app.pixi.stage.removeChild( this );

      // Remove condição de tela atual
      GameScreen.current = null;

      // Sinaliza fim da saída da tela
      m.events.screenChangeEnd.leave.emit( this );

      // Destrói tela
      this.destroy( { children: true } );
    }

    /// Toca música da tela
    gameScreen.playSoundtrack = function () {
      // Não executa função se tela alvo não for a atual ou não tiver uma música lhe vinculada
      if( GameScreen.current != this || !this.soundTrack ) return false;

      // Caso navegador estime que música possa ser tocada sem interrupções, inicia-a
      if( this.soundTrack.readyState >= 4 ) this.soundTrack.play()

      // Do contrário, torna a executar esta função em um momento posterior
      else setTimeout( this.playSoundtrack.bind( this ), 1000 );
    }
  }

  // Transita para a tela inicial
  GameScreen.begin = function () {
    // Define e entra em tela inicial
    return new m.LoadingScreen().enter();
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
    if( m.app.isInDevelopment ) window.gameScreen = this.current;

    // Retorna nova tela
    return newScreen;
  }
}

/// Propriedades do protótipo
GameScreen.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: GameScreen }
} );
