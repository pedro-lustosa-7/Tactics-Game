// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const CardsList = function ( config = {} ) {
  // Iniciação de propriedades
  CardsList.init( this );

  // Identificadores
  var { type, commander } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( [ 'command', 'creature', 'equipment', 'magic' ].includes( type ) );
    m.oAssert( type == 'command' || commander?.content?.stats?.command );
  }

  // Superconstrutor
  PIXI.Container.call( this );

  // Configurações pós-superconstrutor

  /// Adição do tipo ao nome, se necessário
  if( !this.name.startsWith( type + '-' ) ) this.name = type + '-' + this.name;

  /// Atribuição do tipo
  this.type = type;

  /// Geração das cartas segundo tipo de lista
  buildCards: {
    // Identificadores
    let scopes = commander?.content.stats.command.scopes,
        scopeRaces = scopes?.creature.max ?
          Object.keys( scopes.race ).filter( race => scopes.race[ race ].max ) : [],
        scopeExperienceLevels = scopes?.creature.max ?
          Object.keys( scopes.experience.level ).filter( level => scopes.experience.level[ level ].max ).map( level => Number( level ) ) : [];

    // Identificação do tipo de lista
    switch( type ) {
      case 'command': {
        // Adiciona à lista cartas de comandantes
        for( let cardConstructor of m.data.cards.commanders ) this.cards.push( this.addChild( new cardConstructor() ) );
        break;
      }
      case 'creature': {
        // Apenas adiciona cartas de criaturas caso escopo as abarque
        if( !scopes.creature.max ) break;

        // Itera por construtores de criaturas
        for( let cardConstructor of m.data.cards.creatures ) {
          // Filtra construtores cujo protótipo não seja uma instância de humanoides
          if( !( cardConstructor.prototype instanceof m.Humanoid ) ) continue;

          // Identificadores
          let sampleCard = new cardConstructor(),
              [ cardRace, cardRoleType ] = [ sampleCard.content.typeset.race, sampleCard.content.typeset.role?.type ];

          // Filtra fichas
          if( sampleCard.isToken ) continue;

          // Filtra raças fora do escopo
          if( !scopeRaces.includes( cardRace ) ) continue;

          // Filtra cargos fora do escopo
          if( !scopes.role.type[ cardRoleType ].max ) continue;

          // Adiciona à lista cartas de criaturas, por nível de experiência
          for( let level of scopeExperienceLevels ) this.cards.push( this.addChild( new cardConstructor( { level: level } ) ) );
        }
        break;
      }
      case 'equipment': {
        // Apenas adiciona cartas de equipamentos caso escopo os abarque
        if( !scopes.equipment.max ) break;

        // Identificadores
        let [ scopeSizes, commanderSize ] = [ [], commander.content.typeset.size ],
            sizesByRace = {
              small: [ 'halfing', 'gnome', 'goblin' ],
              medium: [ 'human', 'orc', 'elf', 'dwarf' ],
              large: [ 'ogre' ]
            };

        // Identifica tamanhos suportados pelo escopo

        /// Pelo das raças
        for( let size in sizesByRace ) {
          if( scopeRaces.some( race => sizesByRace[ size ].includes( race ) ) ) scopeSizes.push( size );
        }

        /// Pelo do comandante
        if( commanderSize && !scopeSizes.includes( commanderSize ) ) scopeSizes.push( commanderSize );

        /// Ordena tamanhos
        scopeSizes.sort( function ( a, b ) {
          let aSize = a == 'small' ? 1 : a == 'medium' ? 2 : 3,
              bSize = b == 'small' ? 1 : b == 'medium' ? 2 : 3;

          return aSize - bSize;
        } );

        // Itera por construtores de equipamentos
        for( let cardConstructor of m.data.cards.equipments ) {
          // Identificadores
          let sampleCard = new cardConstructor();

          // Para equipamentos sem tamanho
          if( !sampleCard.content.typeset.size ) {
            // Adiciona carta à lista
            this.cards.push( this.addChild( sampleCard ) );
          }
          // Para equipamentos com tamanho
          else {
            // Para armas mundanas
            if( sampleCard.content.typeset.equipage == 'weapon' && [ 'normal', 'masterpiece' ].includes( sampleCard.content.typeset.grade ) ) {
              // Itera por tamanhos do escopo
              for( let size of scopeSizes ) {
                // Filtra armas largas não existentes
                if( size == 'large' && [ 'sword', 'bow', 'crossbow' ].includes( sampleCard.content.typeset.role.name ) ) continue;

                // Itera por categorias mundanas, e adiciona à lista as variações da carta
                for( let grade of [ 'normal', 'masterpiece' ] ) this.cards.push( this.addChild( new cardConstructor( { size: size, grade: grade } ) ) );
              }
            }
            // Para equipamentos que não sejam armas mundanas
            else {
              // Itera por tamanhos do escopo
              for( let size of scopeSizes ) {
                // Filtra armas largas não existentes
                if( size == 'large' && [ 'sword', 'bow', 'crossbow' ].includes( sampleCard.content.typeset.role?.name ) ) continue;

                // Adiciona à lista variações da carta
                this.cards.push( this.addChild( new cardConstructor( { size: size } ) ) );
              }
            }
          }
        }
        break;
      }
      case 'magic': {
        // Apenas adiciona cartas de magias caso escopo as abarque
        if( !scopes.magic.max ) break;

        // Identificadores
        let [ scopePaths, commanderPaths ] = [ [], commander.content.stats.channeling?.paths ?? {} ],
            pathsByRaceAndLevel = {
              metoth: {
                human: 1, elf: 1, halfing: 1, gnome: 1, goblin: 3, ogre: 1
              },
              enoth: {
                human: 2, orc: 1, elf: 1, gnome: 1, goblin: 2
              },
              powth: {
                human: 1, elf: 1, halfing: 1, goblin: 1
              },
              voth: {
                human: 1, orc: 1, elf: 1, gnome: 1
              },
              faoth: {
                human: 1, orc: 1, elf: 1, halfing: 1, gnome: 1
              }
            };

        // Identifica sendas suportadas pelo escopo

        /// Por raça e experiência
        forPath: for( let path in pathsByRaceAndLevel ) {
          forRace: for( let race in pathsByRaceAndLevel[ path ] ) {
            if( scopeRaces.includes( race ) && scopeExperienceLevels.some( level => level >= pathsByRaceAndLevel[ path ][ race ] ) ) {
              scopePaths.push( path );
              continue forPath;
            }
          }
        }

        /// Por habilidades do comandante
        for( let path in commanderPaths )
          if( commanderPaths[ path ].skill && !scopePaths.includes( path ) ) scopePaths.push( path );

        // Itera por construtores de magias
        for( let cardConstructor of m.data.cards.magics ) {
          // Identificadores
          let sampleCard = new cardConstructor();

          // Filtra magias cuja senda esteja fora do escopo
          if( !scopePaths.includes( sampleCard.content.typeset.path ) ) continue;

          // Adiciona à lista carta de magia alvo
          this.cards.push( this.addChild( sampleCard ) );
        }
      }
    }
  }

  /// Configura cartas
  this.cards.config();
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  CardsList.init = function ( component ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( component instanceof CardsList );

    // Atribuição de propriedades iniciais

    /// Nome
    component.name = 'cards-list';

    /// Tipo
    component.type = '';

    /// Cartas
    component.cards = [];

    /// Fim da área visível da lista de cartas
    component.displayOffset = 1600;

    // Atribuição de propriedades de 'cards'
    let cards = component.cards;

    // Configurações iniciais para as cartas da lista
    cards.config = function () {
      // Posiciona as cartas da lista
      this.arrange();

      // Itera por cartas
      for( let card of this ) {
        // Define visibilidade padrão das seções da carta
        for( let section of [ 'heading', 'footer' ] ) card.body.front[ section ].visible = m.Card.sectionsVisibility.list;
      }
    }

    // Posiciona as cartas da lista
    cards.arrange = function ( startIndex = 0 ) {
      // Identificadores
      var [ marginX, previousCard ] = [ 32 ];

      // Posiciona cartas a partir da do índice inicial
      for( let i = startIndex; i < this.length; i++ ) {
        // Captura carta atual
        let currentCard = this[ i ];

        // Filtra cartas que não estejam inseridas na lista
        if( currentCard.parent != component ) continue;

        // Posiciona carta atual
        currentCard.x = previousCard ? previousCard.x + previousCard.width + marginX : 0;

        // Define visibilidade da carta
        currentCard.visible = currentCard.x + currentCard.width <= component.displayOffset ? true : false;

        // Atualiza carta anterior
        previousCard = currentCard;
      }

      // Posiciona cartas até a do índice inicial
      for( let i = 0; i < startIndex; i++ ) {
        // Captura carta atual
        let currentCard = this[ i ];

        // Filtra cartas que não estejam inseridas na lista
        if( currentCard.parent != component ) continue;

        // Posiciona carta atual
        currentCard.x = previousCard ? previousCard.x + previousCard.width + marginX : 0;

        // Define visibilidade da carta
        currentCard.visible = currentCard.x + currentCard.width <= component.displayOffset ? true : false;

        // Atualiza carta anterior
        previousCard = currentCard;
      }
    }
  }
}

/// Propriedades do protótipo
CardsList.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: CardsList }
} );
