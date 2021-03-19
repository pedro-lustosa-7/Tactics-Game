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
        for( let componentName of [ 'cardHeading', 'cardStats', 'cardTypeset', 'cardCommand', 'cardEffects', 'cardFlavor' ] ) {
          // Cria e inseri componente
          displayCard.info[ componentName ] = displayCard.info.addChild( new PIXI.Container() );

          // Nomeia componente
          displayCard.info[ componentName ].name = componentName;

          // Cria objeto de seções do componente
          displayCard.info[ componentName ].sections = {};

          // Inseri componente na lista de componentes do corpo da área de informações, se aplicável
          if( componentName != 'cardHeading' ) displayCard.info.bodyComponents.push( displayCard.info[ componentName ] );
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
        displayCard.info.cardHeading.sections.title = displayCard.info.cardHeading.addChild( buildTitle() );

        //// Estatísticas da carta para humanoides
        if( card instanceof m.Humanoid ) buildHumanoidSection()

        //// Estatísticas da carta para armas
        else if( card instanceof m.Weapon ) buildWeaponSection()

        //// Estatísticas da carta para trajes
        else if( card instanceof m.Garment ) buildGarmentSection();

        //// Comando
        if( m.GameScreen.current == m.boardScreen ) buildCommandSection( card.deck.owner.decks.gameDeck.cards.commander );

        //// Epígrafe
        displayCard.info.cardFlavor.sections.epigraph = displayCard.info.cardFlavor.addChild( buildEpigraph() );

        //// Crédito pela ilustração da carta
        if( isFieldFrame ) displayCard.info.cardFlavor.sections.artistInfo = displayCard.info.cardFlavor.addChild( buildArtistInfo() );

        //// Menu de componentes da área de informações
        displayCard.info.cardHeading.sections.componentsMenu = displayCard.info.cardHeading.addChild( buildComponentsMenu() );

        /// Ajusta tamanho de área de informações
        if( !isFieldFrame ) displayCard.info.scale.set( 1.5 );

        /// Posicionamentos

        //// Do contedor da área de informações
        displayCard.info.position.set( displayCard.body.front.width + 10, 0 );

        //// Dos componentes no corpo da área de informações
        for( let component of displayCard.info.bodyComponents ) {
          // Identificadores
          let marginY = 14,
              sections = Object.values( component.sections ).flat();

          // Posicionamento
          component.y = displayCard.info.cardHeading.y + displayCard.info.cardHeading.height + marginY;

          // Itera por seções do componente alvo
          for( let i = 0; i < sections.length; i++ ) {
            // Captura última seção
            let previousSection = sections[ i - 1 ];

            // Posiciona seção atual
            sections[i].position.y = previousSection ? previousSection.position.y + previousSection.height + marginY : 0;
          }

          // Oculta componentes outros que o de nome 'cardStats'
          if( component.name != 'cardStats' ) component.visible = false;
        }

        //// Da carta a ser exibida
        displayCard.position.set( frame.width * .015, frame.height * .5 - displayCard.height * .5 );

        //// Do menu de componentes da área de informações
        componentsMenuPosition: {
          let componentsMenu = displayCard.info.cardHeading.sections.componentsMenu;

          componentsMenu.x = frame.width - displayCard.x * 2 - displayCard.body.front.getBounds().width - ( componentsMenu.width + 10 );
        }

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
                  card instanceof m.Weapon ? { super: 'weapons', sub: card.content.typeset.role.name } :
                  [ m.Garment, m.Implement ].some( constructor => card instanceof constructor ) ? { super: 'equipages', sub: card.content.typeset.equipage } :
                  { super: 'paths', sub: card.content.typeset.path };

                // Retorna ícone do título
                return new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons[ iconPath.super ][ iconPath.sub ] ] );
              } )();

          // Inserção dos elementos
          titleContainer.addChild( titleText, titleIcon );

          // Redimensionamento do ícone
          titleIcon.scale.set( .34 );

          // Posicionamento do texto
          titleText.position.set( titleIcon.width + 10, titleContainer.height * .5 - titleText.height * .5 );

          // Retorna contedor do título
          return titleContainer;
        }

        // Monta menu de componentes da área de informações da moldura
        function buildComponentsMenu() {
          // Identificadores
          var componentsMenu = new PIXI.Container(),
              menuOptions = componentsMenu.options = {},
              previousOption = null,
              marginX = 8;

          // Itera por componentes da área de informações
          for( let component of displayCard.info.bodyComponents ) {
            let assetName = component.name.slice( component.name.search( /(?<=card)./ ) ).toLowerCase();

            // Filtra apenas componentes com seções
            if( !Object.keys( displayCard.info[ component.name ].sections ).length ) continue;

            // Define opção do menu, enquanto um ícone do componente alvo
            let option = menuOptions[ component.name ] = componentsMenu.addChild(
              new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.cardComponents[ assetName ] ] )
            );

            // Define texto suspenso da opção alvo
            option.hoverText = m.displayTexts.getCardComponent( assetName );

            // Redimensiona opção alvo
            option.scale.set( .12 );

            // Posiciona opção alvo
            option.x = previousOption ? previousOption.x + previousOption.width + marginX : 0;

            // Torna opção alvo interativa
            option.interactive = option.buttonMode = true;

            // Adiciona evento para exibição do componente da opção
            option.addListener( 'click', frame.content.showComponent.bind( frame.content, component.name ) );

            // Atualiza última opção do menu
            previousOption = option;
          }

          // Retorna menu de componentes
          return componentsMenu;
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
              creatures = commander.deck.cards.creatures,
              commandSections = displayCard.info.cardCommand.sections;

          // Seção dos tipos primitivos
          commandSections.primitiveType = displayCard.info.cardCommand.addChild( buildSection( {
            caption: 'Tipo Primitivo:',
            sections: { creature: null, equipment: null, magic: null },
            sectionsFilter: ( name ) => scopes[ name ].max > 0,
            iconsKey: 'primitiveTypes',
            textsCallback: ( name ) => commander.deck.cards[ name + 's' ].length.toString()
          } ) );

          /// Definição dos textos suspensos
          for( let i = 0; i < commandSections.primitiveType.names.length; i++ ) {
            let name = commandSections.primitiveType.names[i],
                icon = commandSections.primitiveType.icons[i],
                text = commandSections.primitiveType.texts[i];

            // Do ícone alvo
            icon.hoverText = m.displayTexts.getPrimitiveType( name );

            // Do texto alvo
            text.hoverText = getTextsHoverText( scopes[ name ] );
          }

          // Seção da raça
          commandSections.race = displayCard.info.cardCommand.addChild( buildSection( {
            caption: 'Raça:',
            sections: scopes.race,
            sectionsFilter: ( name ) => scopes.race[ name ].max > 0,
            iconsKey: 'races',
            textsCallback: ( name ) => creatures.filter( creature => creature.content.typeset.race == name ).length.toString()
          } ) );

          /// Definição dos textos suspensos
          for( let i = 0; i < commandSections.race.names.length; i++ ) {
            let name = commandSections.race.names[i],
                icon = commandSections.race.icons[i],
                text = commandSections.race.texts[i];

            // Do ícone alvo
            icon.hoverText = m.displayTexts.getRace( name );

            // Do texto alvo
            text.hoverText = getTextsHoverText( scopes.race[ name ] );
          }

          /// Adição das junções
          if( scopes.joins.race.max > 0 ) {
            // Montagem da seção renderizável
            buildSection( {
              insertInto: { section: commandSections.race, position: commandSections.race.containers.length },
              sections: { joins: null },
              iconsKey: 'misc',
              textsCallback: () => Math.max( ( commandSections.race.texts.filter( bitmap => bitmap.text > 0 ).length - 1 ), 0 ).toString()
            } );

            // Captura do índice das junções
            let joinsIndex = commandSections.race.names.indexOf( 'joins' );

            // Definição dos textos suspensos

            /// Do ícone
            commandSections.race.icons[ joinsIndex ].hoverText = m.displayTexts.getMisc( 'joins' );

            /// Do texto
            commandSections.race.texts[ joinsIndex ].hoverText = getTextsHoverText( scopes.joins.race );
          }

          // Seção do tipo de cargo
          commandSections.roleType = displayCard.info.cardCommand.addChild( buildSection( {
            caption: 'Tipo de Cargo:',
            sections: scopes.role.type,
            sectionsFilter: ( name ) => scopes.role.type[ name ].max > 0,
            iconsKey: 'roleTypes',
            textsCallback: ( name ) => creatures.filter( creature => creature.content.typeset.role.type == name ).length.toString()
          } ) );

          /// Definição dos textos suspensos
          for( let i = 0; i < commandSections.roleType.names.length; i++ ) {
            let name = commandSections.roleType.names[i],
                icon = commandSections.roleType.icons[i],
                text = commandSections.roleType.texts[i];

            // Do ícone alvo
            icon.hoverText = m.displayTexts.getRoleType( name );

            // Do texto alvo
            text.hoverText = getTextsHoverText( scopes.role.type[ name ] );
          }

          /// Adição das junções
          if( scopes.joins[ 'role.type' ].max > 0 ) {
            // Montagem da seção renderizável
            buildSection( {
              insertInto: { section: commandSections.roleType, position: commandSections.roleType.containers.length },
              sections: { joins: null },
              iconsKey: 'misc',
              textsCallback: () => Math.max( ( commandSections.roleType.texts.filter( bitmap => bitmap.text > 0 ).length - 1 ), 0 ).toString()
            } );

            // Captura do índice das junções
            let joinsIndex = commandSections.roleType.names.indexOf( 'joins' );

            // Definição dos textos suspensos

            /// Do ícone
            commandSections.roleType.icons[ joinsIndex ].hoverText = m.displayTexts.getMisc( 'joins' );

            /// Do texto
            commandSections.roleType.texts[ joinsIndex ].hoverText = getTextsHoverText( scopes.joins[ 'role.type' ] );
          }

          // Seção do nível de experiência
          commandSections.experienceLevel = displayCard.info.cardCommand.addChild( buildSection( {
            caption: 'Nível de Experiência:',
            sections: scopes.experience.level,
            sectionsFilter: ( name ) => scopes.experience.level[ name ].max > 0,
            iconsKey: 'experienceLevels',
            textsCallback: ( name ) => creatures.filter( creature => creature.content.typeset.experience.level == name ).length.toString()
          } ) );

          /// Definição dos textos suspensos
          for( let i = 0; i < commandSections.experienceLevel.names.length; i++ ) {
            let name = commandSections.experienceLevel.names[i],
                icon = commandSections.experienceLevel.icons[i],
                text = commandSections.experienceLevel.texts[i];

            // Do ícone alvo
            icon.hoverText = m.displayTexts.getExperienceLevel( name );

            // Do texto alvo
            text.hoverText = getTextsHoverText( scopes.experience.level[ name ] );
          }

          /// Adição das junções
          if( scopes.joins[ 'experience.level' ].max > 0 ) {
            // Montagem da seção renderizável
            buildSection( {
              insertInto: { section: commandSections.experienceLevel, position: commandSections.experienceLevel.containers.length },
              sections: { joins: null },
              iconsKey: 'misc',
              textsCallback: () => Math.max( ( commandSections.experienceLevel.texts.filter( bitmap => bitmap.text > 0 ).length - 1 ), 0 ).toString()
            } );

            // Captura do índice das junções
            let joinsIndex = commandSections.experienceLevel.names.indexOf( 'joins' );

            // Definição dos textos suspensos

            /// Do ícone
            commandSections.experienceLevel.icons[ joinsIndex ].hoverText = m.displayTexts.getMisc( 'joins' );

            /// Do texto
            commandSections.experienceLevel.texts[ joinsIndex ].hoverText = getTextsHoverText( scopes.joins[ 'experience.level' ] );
          }

          // Retorna texto suspenso de texto do escopo passado
          function getTextsHoverText( scope ) {
            return `Mínimo: ${ scope.min.toString() }\n` +
                   `Máximo: ${ scope.max == Infinity ? '∞' : scope.max.toString() }`;
          }
        }

        // Monta seções de estatísticas da carta para humanoides
        function buildHumanoidSection() {
          // Identificadores
          var cardStats = card.content.stats,
              [ cardAttributes, cardFighting, cardChanneling ] = [ cardStats.attributes, cardStats.combativeness.fighting, cardStats.combativeness.channeling ],
              cardEffectivity = cardStats.effectivity,
              cardStatsSections = displayCard.info.cardStats.sections;

          // Atributos

          /// Montagem da seção renderizável
          cardStatsSections.attributes = displayCard.info.cardStats.addChild( buildSection( {
            caption: 'Atributos:',
            sections: cardAttributes.current,
            iconsKey: 'attributes',
            textsCallback: ( name ) => cardAttributes.current[ name ].toString()
          } ) );

          /// Definição dos textos suspensos
          for( let i = 0; i < cardStatsSections.attributes.names.length; i++ ) {
            let name = cardStatsSections.attributes.names[i],
                icon = cardStatsSections.attributes.icons[i],
                text = cardStatsSections.attributes.texts[i];

            // Do ícone alvo
            icon.hoverText = m.displayTexts.getAttribute( name );

            // Do texto alvo
            text.hoverText = cardAttributes.base[ name ].toString();
          }

          // Luta
          if( cardFighting ) {
            // Montagem da seção renderizável
            cardStatsSections.fighting = displayCard.info.cardStats.addChild( buildSection( {
              caption: 'Luta:',
              sections: cardFighting.weapons,
              iconsKey: 'weapons',
              textsCallback: ( name ) => cardFighting.weapons[ name ].skill.toString()
            } ) );

            // Definição dos textos suspensos
            for( let i = 0; i < cardStatsSections.fighting.names.length; i++ ) {
              let name = cardStatsSections.fighting.names[i],
                  icon = cardStatsSections.fighting.icons[i],
                  text = cardStatsSections.fighting.texts[i];

              // Do ícone alvo
              icon.hoverText = m.displayTexts.getWeapon( name );

              // Do texto alvo
              text.hoverText = cardFighting.weapons[ name ].baseSkill.toString();
            }
          }

          // Canalização
          if( cardChanneling ) {
            // Montagem da seção renderizável
            cardStatsSections.channeling = displayCard.info.cardStats.addChild( buildSection( {
              caption: 'Canalização:',
              sections: cardChanneling.paths,
              sectionsFilter: ( name ) => cardChanneling.paths[ name ].skill,
              iconsKey: 'paths',
              textsCallback: ( name ) => cardChanneling.paths[ name ].skill.toString()
            } ) );

            // Definição dos textos suspensos
            for( let i = 0; i < cardStatsSections.channeling.names.length; i++ ) {
              let name = cardStatsSections.channeling.names[i],
                  icon = cardStatsSections.channeling.icons[i],
                  text = cardStatsSections.channeling.texts[i];

              // Do ícone alvo
              icon.hoverText = m.displayTexts.getPath( name );

              /// Adendo ao texto para sendas polares
              if( [ 'positive', 'negative' ].includes( cardChanneling.paths[ name ].polarity ) )
                icon.hoverText += ` (${ m.displayTexts.getPolarity( cardChanneling.paths[ name ].polarity ) })`;

              // Do texto alvo
              text.hoverText = `${ cardChanneling.mana.current[ name ] }/${ cardChanneling.mana.current.total[ name ] }`;
            }
          }

          // Resistências
          humanoidResistances: {
            // Identificadores
            let displayResistances = {},
                resistancesArray = [
                  cardEffectivity.natural.current.resistances, card.garments.primary.resistances, card.garments.secondary.resistances
                ].filter( resistances => resistances );

            // Itera por fontes de resistências
            for( let resistances of resistancesArray ) {
              for( let resistance in resistances ) {
                // Atribui ao objeto de resistências para renderização valor inicial de resistência alvo
                displayResistances[ resistance ] ??= 0;

                // Adiciona ao objeto de resistências para renderização valor de resistência alvo
                displayResistances[ resistance ] += resistances[ resistance ];
              }
            }

            // Encerra bloco caso o valor de todas as resistências para renderização seja 0
            if( Object.values( displayResistances ).every( resistance => !resistance ) ) break humanoidResistances;

            // Montagem da seção renderizável
            cardStatsSections.resistances = displayCard.info.cardStats.addChild( buildSection( {
              caption: 'Resistências:',
              sections: displayResistances,
              sectionsFilter: ( name ) => displayResistances[ name ],
              iconsKey: 'damages',
              textsCallback: ( name ) => displayResistances[ name ].toString()
            } ) );

            // Definição dos textos suspensos
            for( let i = 0; i < cardStatsSections.resistances.names.length; i++ ) {
              let name = cardStatsSections.resistances.names[i],
                  icon = cardStatsSections.resistances.icons[i],
                  text = cardStatsSections.resistances.texts[i];

              // Do ícone alvo
              icon.hoverText = m.displayTexts.getDamage( name );

              // Do texto alvo
              text.hoverText = cardEffectivity.natural.base.resistances[ name ];
            }
          }
        }

        // Monta seções de estatísticas da carta para armas
        function buildWeaponSection() {
          // Identificadores
          var cardEffectivity = card.content.stats.effectivity,
              [ cardAttacks, cardDefenses ] = [ cardEffectivity.current.attacks, cardEffectivity.current.defenses ],
              attacksArray = displayCard.info.cardStats.sections.attacks = [],
              defensesArray = displayCard.info.cardStats.sections.defenses = [];

          // Ataques
          cardAttacks.forEach( function ( attack, index ) {
            // Montagem de estatísticas gerais da seção renderizável
            attacksArray.push( displayCard.info.cardStats.addChild( buildSection( {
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
            defensesArray.push( displayCard.info.cardStats.addChild( buildSection( {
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

        // Monta seções de estatísticas da carta para trajes
        function buildGarmentSection() {
          // Identificadores
          var cardEffectivity = card.content.stats.effectivity,
              [ cardCoverage, cardResistances ] = [ cardEffectivity.current.coverage, cardEffectivity.current.resistances ],
              cardStatsSections = displayCard.info.cardStats.sections;

          // Cobertura

          /// Montagem da seção renderizável
          cardStatsSections.coverage = displayCard.info.cardStats.addChild( buildSection( {
            caption: 'Cobertura:',
            sections: { coverage: null },
            iconsKey: 'stats',
            textsCallback: () => cardCoverage.toString()
          } ) );

          /// Definição dos textos suspensos
          for( let i = 0; i < cardStatsSections.coverage.names.length; i++ ) {
            let name = cardStatsSections.coverage.names[i],
                icon = cardStatsSections.coverage.icons[i],
                text = cardStatsSections.coverage.texts[i];

            // Do ícone alvo
            icon.hoverText = m.displayTexts.getStat( name );

            // Do texto alvo
            text.hoverText = cardEffectivity.base[ name ].toString();
          }

          // Resistências

          /// Montagem da seção renderizável
          cardStatsSections.resistances = displayCard.info.cardStats.addChild( buildSection( {
            caption: 'Resistências:',
            sections: cardResistances,
            sectionsFilter: ( name ) => cardResistances[ name ] > 0,
            iconsKey: 'damages',
            textsCallback: ( name ) => cardResistances[ name ].toString()
          } ) );

          /// Definição dos textos suspensos
          for( let i = 0; i < cardStatsSections.resistances.names.length; i++ ) {
            let name = cardStatsSections.resistances.names[i],
                icon = cardStatsSections.resistances.icons[i],
                text = cardStatsSections.resistances.texts[i];

            // Do ícone alvo
            icon.hoverText = m.displayTexts.getDamage( name );

            // Do texto alvo
            text.hoverText = cardEffectivity.base.resistances[ name ].toString();
          }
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

      /// Muda componente visível na área de informações da moldura para o de nome passado no argumento
      content.showComponent = function ( componentName ) {
        // Apenas executa função se em moldura existir uma carta
        if( !this.card ) return false;

        // Identificadores
        var component = this.card.info[ componentName ],
            visibleComponent = this.card.info.bodyComponents.find( component => component.visible );

        // Validação
        if( m.gameWindow.developmentEnv ) m.oAssert( this.card.info.bodyComponents.some( component => component.name == componentName ) );

        // Encerra função caso componente alvo já seja o visível
        if( component == visibleComponent ) return false;

        // Troca visibilidade entre componente alvo e componente atualmente visível
        [ component.visible, visibleComponent.visible ] = [ true, false ];

        // Retorna conteúdo da moldura
        return this;
      }

      /// Alterna conteúdo visível na área de informações da moldura entre o de estatísticas da carta e o de nome passado no argumento
      content.toggleVisibleComponent = function ( componentName ) {
        // Apenas executa função se em moldura existir uma carta
        if( !this.card ) return false;

        // Identificadores
        var component = this.card.info[ componentName ],
            visibleComponent = this.card.info.bodyComponents.find( component => component.visible );

        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( componentName != 'cardStats' );
          m.oAssert( this.card.info.bodyComponents.some( component => component.name == componentName ) );
        }

        // Encerra função caso componente alvo não contenha nenhuma seção
        if( !Object.keys( component.sections ).length ) return false;

        // Se aplicável, omite componente atualmente visível caso não tenha relação com os alvos da troca de visibilidade
        if( ![ componentName, 'cardStats' ].includes( visibleComponent.name ) ) visibleComponent.visible = false;

        // Troca visibilidade entre componente alvo e o de estatísticas da carta
        [ component.visible, this.card.info.cardStats.visible ] = component.visible ? [ false, true ] : [ true, false ];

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
