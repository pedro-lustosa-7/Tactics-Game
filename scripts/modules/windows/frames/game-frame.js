// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameFrame = function ( config ) {
  // Iniciação de propriedades
  GameFrame.init( this );

  // Identificadores
  var [ name, parent, substitute ] = [ config.name, config.parent, config.substitute ],
      y = config.y ?? substitute.y ?? 0,
      height = config.height ?? substitute.height;

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( name && parent && height );

  // Superconstrutor
  PIXI.Graphics.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome, substituto
  for( let configName of [ 'name', 'substitute' ] ) this[ configName ] = config[ configName ] || this[ configName ];

  /// Tipo

  //// Para molduras em róis
  if( parent instanceof m.Pool ) this.type = 'poolFrame'

  //// Para molduras em campos
  else if( parent instanceof m.Field ) this.type = 'fieldFrame';

  /// Posição vertical
  this.y = y;

  /// Atividade
  if( this.name == '1' ) this.isActive = true;

  // Configurações da moldura

  /// Geração
  this.lineStyle( 1, 0xFFFFFF, 1, 0 );
  this.beginFill( 0x000000 );
  this.drawRect( 0, 0, parent.width, height );
  this.endFill();

  /// Oculta moldura caso seu substituto esteja visível
  if( this.substitute?.visible ) this.visible = false;

  /// Inseri moldura na tela
  parent.addChild( this );
}

/// Propriedades do construtor
Object.defineProperties( GameFrame, {
  // Iniciação de propriedades
  init: {
    value: function ( frame ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( frame instanceof GameFrame );

      // Atribuição de propriedades iniciais

      /// Nome
      frame.name = '';

      /// Tipo
      frame.type = 'fieldFrame';

      /// Elemento a aparacer no lugar da moldura, caso ela esteja oculta
      frame.substitute = null;

      /// Indica se moldura está ativa
      frame.isActive = false;

      /// Conteúdo atualmente exibido pela moldura
      frame.content = {};

      /// Exibe moldura
      frame.show = function () {
        // Oculta elemento substituto da moldura, se aplicável
        if( this.substitute ) this.substitute.visible = false;

        // Exibe moldura
        this.visible = true;

        // Retorna moldura
        return this;
      }

      /// Oculta moldura
      frame.hide = function () {
        // Oculta moldura
        this.visible = false;

        // Exibe elemento substituto da moldura, se aplicável
        if( this.substitute ) this.substitute.visible = true;

        // Retorna moldura
        return this;
      }

      /// Alterna exibição da moldura
      frame.toggle = function () {
        // Alternação da exibição de moldura
        return this.visible ? this.hide() : this.show();
      }

      // Atribuição de propriedades de 'content'
      let content = frame.content;

      /// Carta exibida pela moldura
      content.card = null;

      /// Exibe na moldura conteúdo de uma carta
      content.showCard = function ( card ) {
        // Identificadores
        var displayCard = new PIXI.Container(),
            isFieldFrame = frame.type == 'fieldFrame';

        // Validação
        if( m.gameWindow.developmentEnv ) m.oAssert( card instanceof m.Card );

        // Remoção da carta atualmente exibida

        /// Remove carta da moldura
        if( this.card ) frame.removeChild( this.card );

        /// Remove relação entre carta e conteúdo da moldura
        this.card = null;

        // Configurações da carta a ser exibida

        /// Atributos

        //// Base
        [ displayCard.body, displayCard.info ] = [ card.body.build.call( {}, true ), new PIXI.Container() ];

        //// Para o controle da visibilidade das seções da carta
        displayCard.body.updateSectionsVisibility = card.body.updateSectionsVisibility;

        //// Para captura dos componentes no corpo da área de informações
        displayCard.info.bodyComponents = [];

        //// Componentes da área de informações
        for( let componentName of [ 'heading', 'command', 'cardData', 'cardFlavor' ] ) {
          // Cria e inseri componente
          displayCard.info[ componentName ] = displayCard.info.addChild( new PIXI.Container() );

          // Nomeia componente
          displayCard.info[ componentName ].name = componentName;

          // Cria objeto de seções do componente
          displayCard.info[ componentName ].sections = {};

          // Inseri componente na lista de componentes do corpo da área de informações, se aplicável
          if( componentName != 'heading' ) displayCard.info.bodyComponents.push( displayCard.info[ componentName ] );
        }

        /// Interatividade de componentes
        displayCard.body.front.interactive = true;

        /// Inserção de elementos
        displayCard.addChild( displayCard.body.front, displayCard.info );

        // Elaboração do conteúdo a ser exibido

        /// Redimensionamento da imagem
        card.toSize.call( displayCard, frame.type );

        /// Adição de seções a área de informações

        //// Título
        displayCard.info.heading.sections.title = displayCard.info.heading.addChild( buildTitle() );

        //// Comando
        if( m.GameScreen.current == m.boardScreen ) buildCommandSection( card.deck.owner.decks.gameDeck.cards.commander );

        //// Dados da carta para humanoides
        if( card instanceof m.Humanoid ) buildHumanoidSection()

        //// Dados da carta para armas
        else if( card instanceof m.Weapon ) buildWeaponSection();

        //// Epígrafe
        displayCard.info.cardFlavor.sections.epigraph = displayCard.info.cardFlavor.addChild( buildEpigraph() );

        //// Crédito pela ilustração da carta
        if( isFieldFrame ) displayCard.info.cardFlavor.sections.artistInfo = displayCard.info.cardFlavor.addChild( buildArtistInfo() );

        /// Ajusta tamanho de área de informações
        if( !isFieldFrame ) displayCard.info.scale.set( 1.5 );

        /// Posicionamentos

        //// Do contedor da área de informações
        displayCard.info.position.set( displayCard.body.front.width + 10, 0 );

        //// Dos componetes no corpo da área de informações
        for( let component of displayCard.info.bodyComponents ) {
          // Identificadores
          let marginY = 14,
              sections = Object.values( component.sections ).flat();

          // Posicionamento
          component.y = displayCard.info.heading.y + displayCard.info.heading.height + marginY;

          // Itera por seções do componente alvo
          for( let i = 0; i < sections.length; i++ ) {
            // Captura última seção
            let previousSection = sections[ i - 1 ];

            // Posiciona seção atual
            sections[i].position.y = previousSection ? previousSection.position.y + previousSection.height + marginY : 0;
          }

          // Oculta componentes outros que o de nome 'cardData'
          if( component.name != 'cardData' ) component.visible = false;
        }

        //// Da carta a ser exibida
        displayCard.position.set( frame.width * .015, frame.height * .5 - displayCard.height * .5 );

        //// Da seção de informações do artista, se existente
        if( displayCard.info.cardFlavor.sections.artistInfo ) {
          let artistInfo = displayCard.info.cardFlavor.sections.artistInfo;

          artistInfo.y = frame.height - displayCard.y * 2 - displayCard.info.cardFlavor.y - artistInfo.height;
        }

        // Relaciona carta a ser exibida com carta do conteúdo da moldura
        this.card = displayCard;

        // Inseri carta na moldura
        frame.addChild( this.card );

        // Adiciona evento para exibição de seção temática da carta via o mouse
        this.card.body.front.addListener( 'mouseover', function() {
          // Identificadores
          var visibleComponent = frame.content.card.info.bodyComponents.find( component => component.visible ),
              cardFlavor = frame.content.card.info.cardFlavor;

          // Não executa função caso componente já esteja visível
          if( cardFlavor == visibleComponent ) return;

          // Adiciona evento para restaurar visibilidade de componente atualmente visível após saída do mouse
          frame.content.card.body.front.once( 'mouseout', resetVisibleComponent );

          // Troca visibilidade entre 'cardFlavor' e 'visibleComponent'
          return [ visibleComponent.visible, cardFlavor.visible ] = [ false, true ];

          // Restaura visibilidade do componente originalmente visível no corpo da área de informações
          function resetVisibleComponent() {
            // Não executa função caso componente visível não seja mais o da temática da carta
            if( !cardFlavor.visible ) return;

            // Restauração da visibilidade
            return [ cardFlavor.visible, visibleComponent.visible ] = [ false, true ];
          }
        } );

        // Retorna conteúdo da moldura
        return this;

        // Monta título da carta a ser exibida
        function buildTitle() {
          // Identificadores
          var titleContainer = new PIXI.Container(),
              titleText = new PIXI.BitmapText( card.content.title, { fontName: m.assets.fonts.sourceSansPro.name } ),
              titleIcon = ( function () {
                // Identificadores
                var iconPath =
                  card instanceof m.Being ? { super: 'races', sub: card.content.typeset.race } :
                  card instanceof m.Equipment ? { super: 'equipages', sub: card.content.typeset.equipage } :
                  { super: 'paths', sub: card.content.typeset.path };

                // Retorna ícone do título
                return new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons[ iconPath.super ][ iconPath.sub ] ] );
              } )();

          // Inserção dos elementos
          titleContainer.addChild( titleText, titleIcon );

          // Redimensionamento do ícone
          titleIcon.scale.set( .34 );

          // Posicionamento dos elementos

          /// Ícone
          titleIcon.position.set( 0 );

          /// Título
          titleText.position.set( titleIcon.width + 10, titleContainer.height * .5 - titleText.height * .5 );

          // Retorna contedor do título
          return titleContainer;
        }

        // Monta epígrafe da carta a ser exibida
        function buildEpigraph() {
          // Identificadores
          var epigraphContainer = new PIXI.Container(),
              textStyle = {
                fontName: m.assets.fonts.sourceSansPro.name, fontSize: -16, maxWidth: frame.width - ( displayCard.body.front.getBounds().width + 30 )
              },
              epigraphText = new PIXI.BitmapText( card.content.epigraph, textStyle );

          // Inserção da epígrafe
          epigraphContainer.addChild( epigraphText );

          // Retorna contedor da epígrafe
          return epigraphContainer;
        }

        // Monta seção sobre ilustrador da carta a ser exibida
        function buildArtistInfo() {
          // Identificadores
          var artistContainer = new PIXI.Container(),
              textStyle = {
                fontName: m.assets.fonts.sourceSansPro.name, fontSize: -16
              },
              artistText = new PIXI.BitmapText( `Imagem feita por ${ m.data.getImageArtist( card.content.image ) }`, textStyle );

          // Inserção do texto sobre artista da imagem
          artistContainer.addChild( artistText );

          // Retorna contedor do artista
          return artistContainer;
        }

        // Monta seções do comando
        function buildCommandSection( commander ) {
          // Identificadores
          var scopes = commander.content.stats.command.scopes,
              creatures = commander.deck.cards.creatures;

          // Seção dos tipos primitivos
          displayCard.info.command.sections.primitiveType = displayCard.info.command.addChild( buildSection( {
            caption: 'Tipo Primitivo:',
            sections: { creature: null, equipment: null, magic: null },
            sectionsFilter: ( name ) => scopes[ name ].max > 0,
            iconsKey: 'primitiveTypes',
            textsCallback: ( name ) => commander.deck.cards[ name + 's' ].length.toString()
          } ) );

          // Definição dos textos suspensos
          for( let i = 0; i < displayCard.info.command.sections.primitiveType.names.length; i++ ) {
            let name = displayCard.info.command.sections.primitiveType.names[i],
                icon = displayCard.info.command.sections.primitiveType.icons[i],
                text = displayCard.info.command.sections.primitiveType.texts[i];

            // Do ícone alvo
            icon.hoverText = m.displayTexts.getPrimitiveType( name );

            // Do texto alvo
            text.hoverText =
              `Mínimo: ${ scopes[ name ].min.toString() }\n` +
              `Máximo: ${ scopes[ name ].max == Infinity ? '∞' : scopes[ name ].max.toString() }`
          }

          // Seção da raça
          displayCard.info.command.sections.race = displayCard.info.command.addChild( buildSection( {
            caption: 'Raça:',
            sections: Object.assign( {}, scopes.race, { joins: scopes.joins[ 'race' ] } ),
            sectionsFilter: ( name ) => scopes.race[ name ]?.max > 0 || ( name == 'joins' && scopes.joins[ 'race' ].max > 0 ),
            iconsKey: 'races',
            textsCallback: function ( name ) {
              // Para raças
              if( name != 'joins' ) return creatures.filter( creature => creature.content.typeset.race == name ).length.toString();

              // Para junções
              let creatureValues = creatures.map( creature => creature.content.typeset.race );

              return Math.max( ( creatureValues.filter( ( value, index, array ) => array.indexOf( value ) == index ).length - 1 ), 0 ).toString();
            }
          } ) );

          // Definição dos textos suspensos
          for( let i = 0; i < displayCard.info.command.sections.race.names.length; i++ ) {
            let name = displayCard.info.command.sections.race.names[i],
                icon = displayCard.info.command.sections.race.icons[i],
                text = displayCard.info.command.sections.race.texts[i],
                scope = name != 'joins' ? scopes.race[ name ] : scopes.joins[ 'race' ];

            // Do ícone alvo
            icon.hoverText = name != 'joins' ? m.displayTexts.getRace( name ) : 'Junções';

            // Do texto alvo
            text.hoverText =
              `Mínimo: ${ scope.min.toString() }\n` +
              `Máximo: ${ scope.max == Infinity ? '∞' : scope.max.toString() }`
          }

          // Seção do tipo de cargo
          displayCard.info.command.sections.roleType = displayCard.info.command.addChild( buildSection( {
            caption: 'Tipo de Cargo:',
            sections: Object.assign( {}, scopes.role.type, { joins: scopes.joins[ 'role.type' ] } ),
            sectionsFilter: ( name ) => scopes.role.type[ name ]?.max > 0 || ( name == 'joins' && scopes.joins[ 'role.type' ].max > 0 ),
            iconsKey: 'roleTypes',
            textsCallback: function ( name ) {
              // Para tipos de cargo
              if( name != 'joins' ) return creatures.filter( creature => creature.content.typeset.role.type == name ).length.toString();

              // Para junções
              let creatureValues = creatures.map( creature => creature.content.typeset.role.type );

              return Math.max( ( creatureValues.filter( ( value, index, array ) => array.indexOf( value ) == index ).length - 1 ), 0 ).toString();
            }
          } ) );

          // Definição dos textos suspensos
          for( let i = 0; i < displayCard.info.command.sections.roleType.names.length; i++ ) {
            let name = displayCard.info.command.sections.roleType.names[i],
                icon = displayCard.info.command.sections.roleType.icons[i],
                text = displayCard.info.command.sections.roleType.texts[i],
                scope = name != 'joins' ? scopes.role.type[ name ] : scopes.joins[ 'role.type' ];

            // Do ícone alvo
            icon.hoverText = name != 'joins' ? m.displayTexts.getRoleType( name ) : 'Junções';

            // Do texto alvo
            text.hoverText =
              `Mínimo: ${ scope.min.toString() }\n` +
              `Máximo: ${ scope.max == Infinity ? '∞' : scope.max.toString() }`
          }

          // Seção do nível de experiência
          displayCard.info.command.sections.experienceLevel = displayCard.info.command.addChild( buildSection( {
            caption: 'Nível de Experiência:',
            sections: Object.assign( {}, scopes.experience.level, { joins: scopes.joins[ 'experience.level' ] } ),
            sectionsFilter: ( name ) => scopes.experience.level[ name ]?.max > 0 || ( name == 'joins' && scopes.joins[ 'experience.level' ].max > 0 ),
            iconsKey: 'experienceLevels',
            textsCallback: function ( name ) {
              // Para níveis de experiência
              if( name != 'joins' ) return creatures.filter( creature => creature.content.typeset.experience.level == name ).length.toString();

              // Para junções
              let creatureValues = creatures.map( creature => creature.content.typeset.experience.level );

              return Math.max( ( creatureValues.filter( ( value, index, array ) => array.indexOf( value ) == index ).length - 1 ), 0 ).toString();
            }
          } ) );

          // Definição dos textos suspensos
          for( let i = 0; i < displayCard.info.command.sections.experienceLevel.names.length; i++ ) {
            let name = displayCard.info.command.sections.experienceLevel.names[i],
                icon = displayCard.info.command.sections.experienceLevel.icons[i],
                text = displayCard.info.command.sections.experienceLevel.texts[i],
                scope = name != 'joins' ? scopes.experience.level[ name ] : scopes.joins[ 'experience.level' ];

            // Do ícone alvo
            icon.hoverText = name != 'joins' ? m.displayTexts.getExperienceLevel( name ) : 'Junções';

            // Do texto alvo
            text.hoverText =
              `Mínimo: ${ scope.min.toString() }\n` +
              `Máximo: ${ scope.max == Infinity ? '∞' : scope.max.toString() }`
          }
        }

        // Monta seções de dados da carta para humanoides
        function buildHumanoidSection() {
          // Identificadores
          var cardStats = card.content.stats,
              [ cardAttributes, cardFighting, cardChanneling ] = [ cardStats.attributes, cardStats.combativeness.fighting, cardStats.combativeness.channeling ];

          // Atributos

          /// Montagem da seção renderizável
          displayCard.info.cardData.sections.attributes = displayCard.info.cardData.addChild( buildSection( {
            caption: 'Atributos:',
            sections: cardAttributes.current,
            iconsKey: 'attributes',
            textsCallback: ( name ) => cardAttributes.current[ name ].toString()
          } ) );

          /// Definição dos textos suspensos
          for( let i = 0; i < displayCard.info.cardData.sections.attributes.names.length; i++ ) {
            let name = displayCard.info.cardData.sections.attributes.names[i],
                icon = displayCard.info.cardData.sections.attributes.icons[i],
                text = displayCard.info.cardData.sections.attributes.texts[i];

            // Do ícone alvo
            icon.hoverText = m.displayTexts.getAttribute( name );

            // Do texto alvo
            text.hoverText = cardAttributes.base[ name ].toString();
          }

          // Luta
          if( cardFighting ) {
            // Montagem da seção renderizável
            displayCard.info.cardData.sections.fighting = displayCard.info.cardData.addChild( buildSection( {
              caption: 'Luta:',
              sections: cardFighting.weapons,
              iconsKey: 'weapons',
              textsCallback: ( name ) => cardFighting.weapons[ name ].skill.toString()
            } ) );

            // Definição dos textos suspensos
            for( let i = 0; i < displayCard.info.cardData.sections.fighting.names.length; i++ ) {
              let name = displayCard.info.cardData.sections.fighting.names[i],
                  icon = displayCard.info.cardData.sections.fighting.icons[i],
                  text = displayCard.info.cardData.sections.fighting.texts[i];

              // Do ícone alvo
              icon.hoverText = m.displayTexts.getWeapon( name );

              // Do texto alvo
              text.hoverText = cardFighting.weapons[ name ].baseSkill.toString();
            }
          }

          // Canalização
          if( cardChanneling ) {
            // Montagem da seção renderizável
            displayCard.info.cardData.sections.channeling = displayCard.info.cardData.addChild( buildSection( {
              caption: 'Canalização:',
              sections: cardChanneling.paths,
              sectionsFilter: ( name ) => cardChanneling.paths[ name ].skill,
              iconsKey: 'paths',
              textsCallback: ( name ) => cardChanneling.paths[ name ].skill.toString()
            } ) );

            // Definição dos textos suspensos
            for( let i = 0; i < displayCard.info.cardData.sections.channeling.names.length; i++ ) {
              let name = displayCard.info.cardData.sections.channeling.names[i],
                  icon = displayCard.info.cardData.sections.channeling.icons[i],
                  text = displayCard.info.cardData.sections.channeling.texts[i];

              // Do ícone alvo
              icon.hoverText = m.displayTexts.getPath( name );

              /// Adendo ao texto para sendas polares
              if( [ 'positive', 'negative' ].includes( cardChanneling.paths[ name ].polarity ) )
                icon.hoverText += ` (${ m.displayTexts.getPolarity( cardChanneling.paths[ name ].polarity ) })`;

              // Do texto alvo
              text.hoverText = `${ cardChanneling.mana.current[ name ] }/${ cardChanneling.mana.current.total[ name ] }`;
            }
          }
        }

        // Monta seções de dados da carta para armas
        function buildWeaponSection() {
          // Identificadores
          var cardEffectivity = card.content.stats.effectivity,
              [ cardAttacks, cardDefenses ] = [ cardEffectivity.current.attacks, cardEffectivity.current.defenses ],
              attacksArray = displayCard.info.cardData.sections.attacks = [],
              defensesArray = displayCard.info.cardData.sections.defenses = [];

          // Ataques
          cardAttacks.forEach( function ( attack, index ) {
            // Montagem de estatísticas gerais da seção renderizável
            attacksArray.push( displayCard.info.cardData.addChild( buildSection( {
              caption: m.displayTexts.getAttack( attack.name ) + ':',
              sections: attack,
              sectionsFilter: ( name ) => ![ 'name', 'damage' ].includes( name ),
              iconsKey: 'stats',
              textsCallback: ( name ) => attack[ name ].toString()
            } ) ) );

            // Captura seção de ataque atual
            let attackSection = attacksArray[ index ];

            // Montagem das estatísticas de dano da seção renderizável
            buildSection( {
              insertInto: { section: attackSection, position: 1 },
              sections: attack.damage,
              iconsKey: 'damages',
              textsCallback: ( name ) => attack.damage[ name ].toString()
            } );

            // Definição dos textos suspensos
            for( let i = 0; i < attackSection.names.length; i++ ) {
              let name = attackSection.names[i],
                  icon = attackSection.icons[i],
                  text = attackSection.texts[i];

              // Para o caso de danos
              if( name in attack.damage ) {
                // Do ícone alvo
                icon.hoverText = m.displayTexts.getDamage( name );

                // Do texto alvo
                text.hoverText = cardEffectivity.base.attacks[ index ].damage[ name ];
              }
              // Para os demais casos
              else {
                // Do ícone alvo
                icon.hoverText = m.displayTexts.getStat( name );

                // Do texto alvo
                text.hoverText = cardEffectivity.base.attacks[ index ][ name ];
              }
            }
          } );

          // Defesas
          cardDefenses.forEach( function ( defense, index ) {
            // Montagem da seção renderizável
            defensesArray.push( displayCard.info.cardData.addChild( buildSection( {
              caption: m.displayTexts.getDefense( defense.name ) + ':',
              sections: defense,
              sectionsFilter: ( name ) => name != 'name',
              iconsKey: 'stats',
              textsCallback: ( name ) => defense[ name ].toString()
            } ) ) );

            // Captura seção de ataque atual
            let defenseSection = defensesArray[ index ];

            // Definição dos textos suspensos
            for( let i = 0; i < defenseSection.names.length; i++ ) {
              let name = defenseSection.names[i],
                  icon = defenseSection.icons[i],
                  text = defenseSection.texts[i];

              // Do ícone alvo
              icon.hoverText = m.displayTexts.getStat( name );

              // Do texto alvo
              text.hoverText = cardEffectivity.base.defenses[ index ][ name ];
            }
          } );
        }

        // Monta uma seção padrão da carta a ser exibida
        function buildSection( config ) {
          // Identificadores
          var sectionContainer = new PIXI.Container(),
              textStyle = {
                fontName: m.assets.fonts.sourceSansPro.name, fontSize: -16
              },
              sectionsCaption = !config.insertInto ? new PIXI.BitmapText( config.caption, textStyle ) : config.insertInto.section.caption,
              sectionNames = !config.sectionsFilter ? Object.keys( config.sections ) : Object.keys( config.sections ).filter( config.sectionsFilter ),
              sectionContainers = sectionNames.map( name => new PIXI.Container() ),
              sectionIcons = sectionNames.map( name => new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons[ config.iconsKey ][ name ] ] ) ),
              sectionTexts = sectionNames.map( name => new PIXI.BitmapText( config.textsCallback( name ), textStyle ) ),
              marginX = 10;

          // Inserção da legenda
          if( !config.insertInto ) sectionContainer.addChild( sectionsCaption );

          // Iteração por contedores da seção
          for( let i = 0; i < sectionContainers.length; i++ ) {
            // Captura último contedor de seção
            let previousContainer = sectionContainers[ i - 1 ];

            // Inserção dos elementos

            /// Seção em seu contedor
            sectionContainers[i].addChild( sectionTexts[i], sectionIcons[i] );

            /// Contedor da seção no contedor de seções
            sectionContainer.addChild( sectionContainers[i] );

            // Redimensionamento do ícone da seção
            sectionIcons[i].scale.set( .18 );

            // Posicionamento dos elementos

            /// Ícone
            sectionIcons[i].position.set( 0, sectionContainers[i].height * .5 - sectionIcons[i].height * .5 );

            /// Texto
            sectionTexts[i].position.set( sectionIcons[i].width + 4, sectionContainers[i].height * .5 - sectionTexts[i].height * .5 );

            /// Contedor da seção
            isFieldFrame ?
              sectionContainers[i].position.set(
                previousContainer ? previousContainer.position.x + previousContainer.width + marginX : 0,
                sectionsCaption.height + 2
              ) :
              sectionContainers[i].position.x =
                previousContainer ? previousContainer.position.x + previousContainer.width + marginX :
                !config.insertInto ? sectionsCaption.width + marginX : 0;
          }

          // Captura informações das seções em seu contedor
          [ sectionContainer.caption, sectionContainer.names ] = [ sectionsCaption, sectionNames ],
          [ sectionContainer.containers, sectionContainer.icons, sectionContainer.texts ] = [ sectionContainers, sectionIcons, sectionTexts ];

          // Se aplicável, inseri seção em uma superseção
          if( config.insertInto ) {
            let [ superSection, position ] = [ config.insertInto.section, config.insertInto.position ],
                previousContainer = superSection.containers[ position - 1 ],
                nextContainer = superSection.containers[ position ];

            // Inserção da subseção na superseção
            superSection.addChildAt( sectionContainer, position );

            // Inserção das propriedades da subseção nas propriedades da superseção
            for( let property of [ 'names', 'containers', 'icons', 'texts' ] ) superSection[ property ].splice( position, 0, ...sectionContainer[ property ] );

            // Ajustes de posicionamento dos contedores da superseção

            /// Posicionamento da subseção
            sectionContainer.position.x =
              previousContainer ? previousContainer.x + previousContainer.width + marginX :
              !isFieldFrame ? superSection.caption.width + marginX : 0;

            /// Posicionamento das seções após subseção
            if( nextContainer ) {
              for( let i = superSection.containers.indexOf( nextContainer ), previousContainer = sectionContainer; i < superSection.containers.length; i++ ) {
                // Posiciona contedor alvo
                superSection.containers[i].x = previousContainer.x + previousContainer.width + marginX;

                // Atualiza contedor anterior ao próximo a ser o alvo
                previousContainer = superSection.containers[i];
              }
            }
          }

          // Retorna contedor da seção
          return sectionContainer;
        }
      }

      /// Alterna conteúdo visível na área de informações da moldura entre o de dados da carta e o passado no argumento
      content.toggleVisibleComponent = function ( componentName ) {
        // Apenas executa função se em moldura existir uma carta
        if( !this.card ) return false;

        // Identificadores
        var component = this.card.info[ componentName ],
            visibleComponent = this.card.info.bodyComponents.find( component => component.visible );

        // Validação
        if( m.gameWindow.developmentEnv ) m.oAssert( [ 'command', 'cardFlavor' ].includes( componentName ) );

        // Se aplicável, omite componente atualmente visível caso não tenha relação com os alvos da troca de visibilidade
        if( ![ componentName, 'cardData' ].includes( visibleComponent.name ) ) visibleComponent.visible = false;

        // Troca visibilidade entre componente alvo e o de dados da carta
        [ component.visible, this.card.info.cardData.visible ] = component.visible ? [ false, true ] : [ true, false ];

        // Retorna conteúdo da moldura
        return this;
      }
    }
  },
  // Altera moldura ativa
  changeActiveFrame: {
    value: function( newActiveFrame ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( m.GameScreen.current.frames.includes( newActiveFrame ) );

      // Captura moldura ativa atual
      var activeFrame = m.GameScreen.current.frames.find( frame => frame.isActive );

      // Desativa moldura ativa atual
      if( activeFrame ) activeFrame.isActive = false;

      // Ativa moldura alvo
      newActiveFrame.isActive = true;

      // Retorna nova moldura ativa
      return newActiveFrame;
    }
  },
  // Transfere alvo para moldura ativa
  showCard: {
    value: function () {
      // Captura moldura ativa
      var activeFrame = m.GameScreen.current.frames?.find( frame => frame.isActive );

      // Chama função homônima da moldura ativa
      return activeFrame?.content.showCard( this ) || false;
    }
  }
} );

/// Propriedades do protótipo
GameFrame.prototype = Object.create( PIXI.Graphics.prototype, {
  // Construtor
  constructor: { value: GameFrame }
} );
