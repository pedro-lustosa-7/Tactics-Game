// Módulos
import * as m from '../../../../modules.js';

( function () {
  // Apenas executa módulo caso sua língua seja a do jogo
  if( m.languages.current != 'pt' ) return;

  // Identificadores
  const components = m.languages.components = {};

  // Propriedades iniciais
  defineProperties: {
    // Para a tela de carregamento
    components.loadingScreen = function () {
      return {
        loading: 'Carregando...',
        start: 'Iniciar'
      };
    }

    // Para o menu da tela de abertura
    components.openingMenu = function () {
      return {
        learn: 'Aprender',
        rulebook: 'Manual',
        videos: 'Vídeos',
        play: 'Jogar',
        decks: 'Baralhos',
        view: 'Visualizar',
        build: 'Montar',
        config: 'Configurações',
        languages: 'Idiomas',
        shortcuts: 'Atalhos',
        back: 'Voltar'
      };
    }

    // Para a tabela de baralhos montados
    components.builtDecksTable = function () {
      return {
        caption: 'Tabela de Baralhos Montados',
        name: 'Nome',
        created: 'Data de Criação',
        modified: 'Data de Modificação',
        matches: 'Partidas',
        wins: 'Vitórias',
        draws: 'Empates',
        losses: 'Derrotas',
        disconnects: 'Desconexões'
      };
    }
  }
} )();
