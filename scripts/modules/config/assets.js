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
        modifier: 'modifier',
        penetration: 'penetration',
        recovery: 'recovery',
        range: 'range',
        conductivity: 'shock'
      },
      // De atributos
      attributes: {
        health: 'health',
        initiative: 'initiative',
        stamina: 'stamina',
        agility: 'agility',
        will: 'will',
        energy: 'energy',
        power: 'power'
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
        0: 'level-0',
        1: 'level-1',
        2: 'level-2',
        3: 'level-3',
        4: 'level-4'
      },
      // De equipagens
      equipages: {
        weapon: 'weapon',
        garment: 'garment',
        implement: 'implement'
      },
      // De tamanhos
      sizes: {
        null: 'null-size',
        small: 'small',
        medium: 'medium',
        large: 'large'
      },
      // De categorias de equipamentos
      equipmentsGrade: {
        ordinary: 'ordinary',
        masterpiece: 'masterpiece',
        artifact: 'artifact',
        relic: 'relic'
      },
      // De armas
      weapons: {
        unarmed: 'unarmed',
        bludgeon: 'bludgeon',
        sword: 'sword',
        axe: 'axe',
        spear: 'spear',
        shield: 'shield',
        sling: 'sling',
        bow: 'bow',
        crossbow: 'crossbow'
      },
      // De manobras
      maneuvers: {
        unarmed: 'unarmed',
        bash: 'blunt',
        cut: 'slash',
        thrust: 'pierce',
        shoot: 'shoot',
        throw: 'throw',
        scratch: 'scratch',
        bite: 'bite',
        swarm: 'swarm',
        burn: 'fire',
        rapture: 'rapture',
        repress: 'ether',
        dodge: 'agility',
        block: 'dummy-icon',
        repel: 'dummy-icon',
        cover: 'dummy-icon'
      },
      // De danos
      damages: {
        blunt: 'blunt',
        slash: 'slash',
        pierce: 'pierce',
        fire: 'fire',
        shock: 'shock',
        mana: 'mana',
        ether: 'ether'
      },
      // De sendas
      paths: {
        metoth: 'metoth',
        enoth: 'enoth',
        powth: 'powth',
        voth: 'voth',
        faoth: 'faoth'
      },
      // De polaridades
      polarities: {
        negative: 'negative',
        apolar: 'apolar',
        positive: 'positive'
      },
      // De durações
      durations: {
        immediate: 'immediate',
        sustained: 'sustained',
        persistent: 'persistent',
        permanent: 'permanent'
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
        fatePoints: 'fate-points'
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
