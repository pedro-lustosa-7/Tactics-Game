// Módulos
import * as m from '../../../../modules.js';

( function () {
  // Apenas executa módulo caso sua língua seja a do jogo
  if( m.languages.current != 'en' ) return;

  // Identificadores
  const components = m.languages.components = {};

  // Propriedades iniciais
  defineProperties: {
    // Para a tela de carregamento
    components.loadingScreen = function () {
      return {
        loading: 'Loading...',
        start: 'Start'
      };
    }

    // Para o menu da tela de abertura
    components.openingMenu = function () {
      return {
        learn: 'Learn',
        manual: 'Manual',
        videos: 'Videos',
        play: 'Play',
        decks: 'Decks',
        view: 'View',
        build: 'Build',
        config: 'Configuration',
        languages: 'Languages',
        shortcuts: 'Shortcuts',
        back: 'Back'
      };
    }

    // Para a tabela de baralhos montados
    components.builtDecksTable = function () {
      return {
        caption: 'Built Decks Table',
        name: 'Name',
        created: 'Created Date',
        modified: 'Modified Date',
        matches: 'Matches',
        wins: 'Wins',
        draws: 'Draws',
        losses: 'Losses',
        disconnects: 'Disconnects'
      };
    }
  }
} )();
