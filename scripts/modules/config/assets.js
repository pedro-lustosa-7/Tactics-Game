// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const assets = {};

/// Propriedades iniciais
defineProperties: {
  // Fontes
  assets.fonts = {
    // Source Sans Pro
    sourceSansPro: {
      // Tamanho padrão
      default: {
        // Nome da fonte
        name: 'Source Sans Pro',
        // Arquivo da fonte
        file: m.uri.game.fonts + 'source-sans-pro/source-sans-pro-16.fnt'
      },
      // Tamanho grande
      large: {
        // Nome da fonte
        name: 'Source Sans Pro Large',
        // Arquivo da fonte
        file: m.uri.game.fonts + 'source-sans-pro/source-sans-pro-22.fnt'
      }
    },
    // Preenchimento extra padrão nas extremidades de fontes
    padding: 2
  };

  // Atlas de texturas
  assets.textureAtlases = ( function () {
    // Identificadores
    var textureAtlases = [];

    // Define atlas de texturas existentes
    for( let i = 1; i <= 3; i++ ) {
      let textureAtlas = {};

      // Configurações do atlas de textura alvo

      /// Nome
      textureAtlas.name = `sprite-sheet-${i}`;

      /// Endereço
      textureAtlas.url = m.uri.game.textureAtlases + textureAtlas.name + '.json';

      // Inseri atlas alvo no conjunto de atlas de texturas
      textureAtlases.push( textureAtlas );
    }

    // Retorna conjunto de atlas de texturas
    return textureAtlases;
  } )();

  // Imagens
  assets.images = {
    // Ilustrações
    illustrations: {

    },
    // Ícones
    icons: {
      // De atividades
      activities: {
        active: 'dummy-icon',
        suspended: 'dummy-icon',
        withdrawn: 'dummy-icon',
        ended: 'dummy-icon'
      },
      // De tipos primitivos
      primitiveTypes: {
        creature: 'dummy-icon',
        equipment: 'dummy-icon',
        magic: 'dummy-icon'
      },
      // De estatísticas diversas
      stats: {
        modifier: 'dummy-icon',
        penetration: 'dummy-icon',
        recovery: 'dummy-icon',
        range: 'dummy-icon',
        conductivity: 'dummy-icon'
      },
      // De atributos
      attributes: {
        health: 'dummy-icon',
        initiative: 'dummy-icon',
        stamina: 'dummy-icon',
        agility: 'dummy-icon',
        will: 'dummy-icon',
        energy: 'dummy-icon',
        power: 'dummy-icon'
      },
      // De raças
      races: {
        human: 'dummy-icon',
        orc: 'dummy-icon',
        elf: 'dummy-icon',
        dwarf: 'dummy-icon',
        halfing: 'dummy-icon',
        gnome: 'dummy-icon',
        goblin: 'dummy-icon',
        ogre: 'dummy-icon',
        bear: 'dummy-icon',
        wolf: 'dummy-icon',
        swarm: 'dummy-icon',
        undead: 'dummy-icon',
        salamander: 'dummy-icon',
        golem: 'dummy-icon',
        tulpa: 'dummy-icon',
        spirit: 'dummy-icon',
        demon: 'dummy-icon',
        angel: 'dummy-icon'
      },
      // De tipos de atuação
      roleTypes: {
        melee: 'dummy-icon',
        ranged: 'dummy-icon',
        magical: 'dummy-icon'
      },
      // De níveis de experiência
      experienceLevels: {
        0: 'dummy-icon',
        1: 'dummy-icon',
        2: 'dummy-icon',
        3: 'dummy-icon',
        4: 'dummy-icon'
      },
      // De equipagens
      equipages: {
        weapon: 'dummy-icon',
        garment: 'dummy-icon',
        implement: 'dummy-icon'
      },
      // De tamanhos
      sizes: {
        null: 'dummy-icon',
        small: 'dummy-icon',
        medium: 'dummy-icon',
        large: 'dummy-icon'
      },
      // De categorias de equipamentos
      equipmentsGrade: {
        ordinary: 'dummy-icon',
        masterpiece: 'dummy-icon',
        artifact: 'dummy-icon',
        relic: 'dummy-icon'
      },
      // De armas
      weapons: {
        unarmed: 'dummy-icon',
        bludgeon: 'dummy-icon',
        sword: 'dummy-icon',
        axe: 'dummy-icon',
        spear: 'dummy-icon',
        shield: 'dummy-icon',
        sling: 'dummy-icon',
        bow: 'dummy-icon',
        crossbow: 'dummy-icon'
      },
      // De manobras
      maneuvers: {
        unarmed: 'dummy-icon',
        bash: 'dummy-icon',
        cut: 'dummy-icon',
        thrust: 'dummy-icon',
        shoot: 'dummy-icon',
        throw: 'dummy-icon',
        scratch: 'dummy-icon',
        bite: 'dummy-icon',
        swarm: 'dummy-icon',
        burn: 'dummy-icon',
        rapture: 'dummy-icon',
        repress: 'dummy-icon',
        dodge: 'dummy-icon',
        block: 'dummy-icon',
        repel: 'dummy-icon',
        cover: 'dummy-icon'
      },
      // De danos
      damages: {
        concussion: 'dummy-icon',
        pierce: 'dummy-icon',
        slash: 'dummy-icon',
        fire: 'dummy-icon',
        shock: 'dummy-icon',
        mana: 'dummy-icon',
        ether: 'dummy-icon'
      },
      // De sendas
      paths: {
        metoth: 'dummy-icon',
        enoth: 'dummy-icon',
        powth: 'dummy-icon',
        voth: 'dummy-icon',
        faoth: 'dummy-icon'
      },
      // De polaridades
      polarities: {
        negative: 'dummy-icon',
        apolar: 'dummy-icon',
        positive: 'dummy-icon'
      },
      // De durações
      durations: {
        immediate: 'dummy-icon',
        sustained: 'dummy-icon',
        persistent: 'dummy-icon',
        permanent: 'dummy-icon'
      },
      // De botões
      buttons: {
        roundGray: 'round-button-gray',
        roundRed: 'round-button-red'
      },
      // Miscelânia
      misc: {
        arrow: 'arrow',
        coin: 'coin',
        config: 'config',
        fatePoints: 'dummy-icon'
      }
    }
  };

  // Áudios
  assets.audios = {
    // Músicas
    soundTracks: {},
    // Efeitos sonoros
    soundEffects: {}
  };

  // Métodos não configuráveis de 'assets.audios'
  Object.defineProperties( assets.audios, {
    // Retorna objeto com áudios de dado tipo
    getByType: {
      value: function ( audioType = '', defaultVolume = 1 ) {
        // Identificadores
        var audiosObject = {},
            audiosList = document.querySelectorAll( `audio[ data-type="${ audioType }" ]` );

        // Itera por áudios
        for( let audio of audiosList ) {
          // Atribui a áudio seu volume padrão
          audio.volume = defaultVolume;

          // Popula objeto de áudios
          audiosObject[ audio.dataset.name ] = audio;

          // Para músicas, adiciona evento para programar repetição do áudio
          if( audioType == 'track' ) audio.addEventListener( 'ended', function ( event ) {
            // Identificadores
            var currentScreen = m.GameScreen.current;

            // Encerra função caso música alvo não seja a da tela atual
            if( currentScreen.soundTrack != event.target ) return;

            // Programa repetição da música
            return setTimeout( function ( audioScreen, audio ) {
              // Se tela atual ainda for a da música, repeti-la
              if( m.GameScreen.current == audioScreen ) return audio.play();
            }, 30000, currentScreen, event.target );
          } );
        }

        // Retorna objeto de áudios
        return audiosObject;
      }
    }
  } );

  // Captura de áudios

  /// Músicas
  assets.audios.soundTracks = assets.audios.getByType( 'track', .25 );

  /// Efeitos sonoros
  assets.audios.soundEffects = assets.audios.getByType( 'effect', .1 )
}
