// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameFrame = function ( config = {} ) {
  // Iniciação de propriedades
  GameFrame.init( this );

  // Identificadores
  var { name, type, borders, substitute, x = 0, y = 0 } = config,
      { width = GameFrame.sizes[ type ]?.width, height = GameFrame.sizes[ type ]?.height } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( name );
    m.oAssert( Object.keys( GameFrame.sizes ).includes( type ) );
    m.oAssert(
      !borders || [ 'all', 'none' ].includes( borders ) || borders.split( '-' ).every( value => [ 'left', 'right', 'top', 'bottom' ].includes( value ) )
    );
  }

  // Superconstrutor
  PIXI.Graphics.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome, tipo, bordas, substituto
  for( let configName of [ 'name', 'type', 'borders', 'substitute' ] ) this[ configName ] = config[ configName ] ?? this[ configName ];

  /// Posicionamento
  this.position.set( x, y );

  // Configurações da moldura

  /// Geração
  this.draw( width, height );

  /// Oculta moldura caso seu substituto esteja visível
  if( this.substitute?.visible ) this.visible = false;

  /// Inseri moldura no arranjo de molduras de sua tela
  m.GameScreen.current.frames.push( this );
}

/// Propriedades do construtor
defineProperties: {
  // Tamanhos de molduras
  GameFrame.sizes = {
    poolFrame: {
      width: 630, height: 244.75
    },
    fieldFrame: {
      width: 630, height: 359
    },
    deckFrame: {
      width: 1290, height: 359
    }
  };

  // Iniciação de propriedades
  GameFrame.init = function ( frame ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( frame instanceof GameFrame );

    // Atribuição de propriedades iniciais

    /// Nome
    frame.name = '';

    /// Tipo
    frame.type = '';

    /// Indica existência de bordas
    frame.borders = 'all';

    /// Elemento a aparacer no lugar da moldura, caso ela esteja oculta
    frame.substitute = null;

    /// Indica se moldura tem prioridade na exibição de conteúdo
    frame.isInFocus = false;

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
      // Identificadores
      var hoverText = m.GameScreen.current.children.find( child => child.name?.startsWith( this.name + '-' ) && child.name?.endsWith( '-hover-text' ) );

      // Remove texto suspenso de moldura, caso exista
      if( hoverText ) m.app.removeHoverText( hoverText );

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

    /// Renderiza moldura
    frame.draw = function ( targetWidth, targetHeight ) {
      // Identificadores
      var [ frameWidth, frameHeight ] = [ targetWidth ?? this.width, targetHeight ?? this.height ],
          borderWidth = 1,
          borderColor = this.isInFocus ? m.data.colors.green : m.data.colors.semiwhite1,
          bordersX = [ 'left', 'right' ].filter( value => this.borders.includes( value ) ),
          bordersY = [ 'top', 'bottom' ].filter( value => this.borders.includes( value ) );

      // Limpa renderização atual
      this.clear();

      // Renderiza ou define aparência de suas bordas, se existentes
      borderConfig: {
        // Para todas
        if( this.borders == 'all' ) {
          // Define bordas, a serem renderizadas junto com o corpo da moldura
          this.lineStyle( borderWidth, borderColor, 1, 0 );
          break borderConfig;
        }

        // Define cor das bordas
        this.beginFill( borderColor );

        // Para esquerda
        if( bordersX.includes( 'left' ) ) this.drawRect( 0, 0, borderWidth, frameHeight );

        // Para direita
        if( bordersX.includes( 'right' ) ) this.drawRect( frameWidth - borderWidth, 0, borderWidth, frameHeight );

        // Para superior
        if( bordersY.includes( 'top' ) ) this.drawRect( 0, 0, frameWidth, borderWidth );

        // Para inferior
        if( bordersY.includes( 'bottom' ) ) this.drawRect( 0, frameHeight - borderWidth, frameWidth, borderWidth );

        // Encerra renderização
        this.endFill();
      }

      // Renderiza corpo da moldura
      drawBody: {
        // Identificadores
        let [ xStart, yStart ] = [ bordersX.includes( 'left' ) ? borderWidth : 0, bordersY.includes( 'top' ) ? borderWidth : 0 ],
            [ bodyWidth, bodyHeight ] = [ frameWidth - borderWidth * bordersX.length, frameHeight - borderWidth * bordersY.length ];

        // Cor de preenchimento
        this.beginFill( m.data.colors.black );

        // Renderização
        this.drawRect( xStart, yStart, bodyWidth, bodyHeight );

        // Encerramento
        this.endFill();
      }

      // Retorna moldura
      return this;
    }

    // Atribuição de propriedades de 'content'
    let content = frame.content;

    /// Contedor do conteúdo exibido pela moldura
    content.container = null;

    /// Identifica tipo do conteúdo na moldura
    content.type = '';

    /// Prepara moldura para exibir um conteúdo
    content.init = function ( targetContent ) {
      // Para caso já exista um conteúdo sendo exibido pela moldura
      if( this.container ) {
        // Encerra função caso conteúdo alvo já seja o exibido na moldura
        if( this.container.source == targetContent ) return false;

        // Remove conteúdo atualmente exibido
        this.clear();
      }

      // Sinaliza início da entrada de contedor
      m.events.frameChangeStart.containerIn.emit( frame, { targetContent: targetContent } );

      // Configurações do conteúdo a ser exibido

      /// Para caso seja uma carta
      if( targetContent instanceof m.Card ) this.buildCard( targetContent )

      /// Para caso seja um baralho
      else if( targetContent instanceof m.Deck ) this.buildDeck( targetContent )

      /// Para caso seja um conteúdo genérico
      else {
        // Inseri conteúdo na moldura, e o captura
        this.container = frame.addChild( targetContent );

        // Define tipo do conteúdo
        this.type = 'misc';
      }

      // Sinaliza fim da entrada de contedor
      m.events.frameChangeEnd.containerIn.emit( frame, { targetContent: targetContent } );
    }

    /// Monta conteúdo da carta a ser exibida
    content.buildCard = function ( sourceCard, isUpdate = false, updateTarget = null ) {
      // Identificadores
      var displayCard = this.container ??= new PIXI.Container(),
          isFieldFrame = frame.type == 'fieldFrame';

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( sourceCard instanceof m.Card );
        m.oAssert( !isUpdate || sourceCard == displayCard.source );
      }

      // Para montagens após primeira
      if( isUpdate ) {
        // Identificadores
        let [ cardDataSections, cardStatsSections ] = [ displayCard.info.cardData.sections, displayCard.info.cardStats?.sections ],
            cardDataRows = displayCard.info.cardData.rows,
            sectionRowIndex = cardDataRows.indexOf( updateTarget );

        // Identifica alvo da remontagem
        switch( updateTarget ) {
          // Remontagem do componente de dados
          case displayCard.info.cardData: {
            // Remoção de seções existentes
            displayCard.info.cardData.removeChildren().forEach( child => child.destroy( { children: true } ) );

            // Limpeza do conteúdo de seções e fileiras
            [ displayCard.info.cardData.sections, displayCard.info.cardData.rows ] = [ {}, [] ];

            // Remontagem das seções
            sourceCard instanceof m.Humanoid ? buildHumanoidData() :
            sourceCard instanceof m.Equipment ? buildEquipmentData() :
            sourceCard instanceof m.Magic ? buildMagicData() :
            sourceCard.isToken ? buildTokenData() : null;

            // Reposicionamento das seções do componente alvo
            positionBodyComponents( [ displayCard.info.cardData ] );

            // Retorna conteúdo da moldura
            return this;
          }
          // Remontagem do componente de estatísticas
          case displayCard.info.cardStats: {
            // Remoção de seções existentes
            displayCard.info.cardStats.removeChildren().forEach( child => child.destroy( { children: true } ) );

            // Limpeza do objeto de seções
            displayCard.info.cardStats.sections = {};

            // Remontagem das seções
            sourceCard instanceof m.Humanoid ? buildHumanoidStats() :
            sourceCard instanceof m.Weapon ? buildWeaponStats() : null;

            // Reposicionamento das seções do componente alvo
            positionBodyComponents( [ displayCard.info.cardStats ] );

            // Retorna conteúdo da moldura
            return this;
          }
          // Remontagem do componente de comando
          case displayCard.info.cardCommand: {
            // Caso carta alvo não seja um comandante, apenas retorna conteúdo da moldura
            if( !sourceCard.content.stats.command ) return this;

            // Remoção de seções existentes
            displayCard.info.cardCommand.removeChildren().forEach( child => child.destroy( { children: true } ) );

            // Limpeza do objeto de seções
            displayCard.info.cardCommand.sections = {};

            // Remontagem das seções
            buildCommandSections( sourceCard );

            // Reposicionamento das seções do componente alvo
            positionBodyComponents( [ displayCard.info.cardCommand ] );

            // Retorna conteúdo da moldura
            return this;
          }
          // Remontagem da seção de efetividade
          case cardDataSections.effectivity:
          case cardStatsSections?.effectivity: {
            // Identificadores
            let targetComponent = cardDataSections.effectivity ? displayCard.info.cardData : displayCard.info.cardStats,
                effectivitySection = buildEffectivitySection();

            // Remoção da seção existente
            targetComponent.removeChild( updateTarget ).destroy( { children: true } );

            // Remoção da seção em seu arranjo de fileiras, se aplicável
            if( sectionRowIndex != -1 ) cardDataRows.splice( sectionRowIndex, 1 );

            // Adição da nova seção
            targetComponent.sections.effectivity = targetComponent.addChild( effectivitySection );

            // Adição da nova seção em seu arranjo de fileiras, se aplicável
            if( sectionRowIndex != -1 ) cardDataRows.splice( sectionRowIndex, 0, effectivitySection );

            // Reposicionamento das seções do componente alvo
            positionBodyComponents( [ targetComponent ] );

            // Retorna conteúdo da moldura
            return this;
          }
          // Remontagem da seção de resistências
          case cardDataSections.resistances:
          case cardStatsSections?.resistances: {
            // Identificadores
            let targetComponent = cardDataSections.resistances ? displayCard.info.cardData : displayCard.info.cardStats,
                resistancesSection = buildResistancesSection();

            // Remoção da seção em seu componente, se aplicável
            if( updateTarget.children.length ) targetComponent.removeChild( updateTarget ).destroy( { children: true } );

            // Remoção da seção em seu arranjo de fileiras, se aplicável
            if( sectionRowIndex != -1 ) cardDataRows.splice( sectionRowIndex, 1 );

            // Atualiza seção de resistências
            targetComponent.sections.resistances = resistancesSection;

            // Adição da nova seção em seu componente, se com conteúdo
            if( resistancesSection.children.length ) targetComponent.addChild( resistancesSection );

            // Adição da nova seção em seu arranjo de fileiras, se aplicável
            if( sectionRowIndex != -1 ) cardDataRows.splice( sectionRowIndex, 0, resistancesSection );

            // Reposicionamento das seções do componente alvo
            positionBodyComponents( [ targetComponent ] );

            // Retorna conteúdo da moldura
            return this;
          }
          // Remontagem da seção de vinculados
          case cardDataSections.attachments: {
            // Remoção da seção existente
            displayCard.info.cardData.removeChild( cardDataRows.splice( sectionRowIndex, 1 ).pop() ).destroy( { children: true } );

            // Remontagem da seção
            cardDataRows.splice( sectionRowIndex, 0, cardDataSections.attachments = displayCard.info.cardData.addChild( buildAttachmentsSection() ) );

            // Reposicionamento das seções do componente alvo
            positionBodyComponents( [ displayCard.info.cardData ] );

            // Retorna conteúdo da moldura
            return this;
          }
          // Retorna erro caso nenhum dos casos tenha sido correspondido
          default:
            throw new Error( 'Invalid argument for "updateTarget".' );
        }
      }

      // Definição do tipo de conteúdo
      this.type = 'card';

      // Configurações do contedor da carta

      /// Atribuição de propriedades
      [ displayCard.source, displayCard.body, displayCard.info ] = [ sourceCard, sourceCard.body.build.call( {}, true ), new PIXI.Container() ];

      /// Controle de visibilidade das seções da carta
      displayCard.body.updateSectionsVisibility = sourceCard.body.updateSectionsVisibility;

      /// Torna imagem da carta interativa
      displayCard.body.front.interactive = true;

      /// Arranjo a conter componentes no corpo da área de informações
      displayCard.info.bodyComponents = [];

      /// Componentes da área de informações
      for( let componentName of [ 'cardHeading', 'cardData', 'cardStats', 'cardCommand', 'cardEffects', 'cardFlavor' ] ) {
        // Cria e inseri componente
        let targetComponent = displayCard.info[ componentName ] = displayCard.info.addChild( new PIXI.Container() );

        // Nomeia componente
        targetComponent.name = componentName;

        // Cria objeto de seções do componente
        targetComponent.sections = {};

        // Filtra 'cardHeading'
        if( componentName == 'cardHeading' ) continue;

        // Inseri componente na lista de componentes do corpo da área de informações
        displayCard.info.bodyComponents.push( targetComponent );

        // Define visibilidade padrão do componente
        targetComponent.visible = false;
      }

      /// Torna visível primeiro componente da área de informações
      displayCard.info.bodyComponents[0].visible = true;

      /// Adição de eventos

      //// Para exibição de seção temática da carta, quando cursor pairar em sua imagem
      displayCard.body.front.addListener( 'mouseover', this.toggleCardFlavor, this );

      //// Adiciona eventos de atualização de dados da carta
      for( let scopeName of [ 'cardContentEnd', 'attachabilityChangeEnd', 'cardUseEnd' ] )
        m.events[ scopeName ].any.add( displayCard.source, this.updateCard, { context: this } );

      /// Inserção de elementos

      //// Componentes da carta a ser exibida em seu contedor
      displayCard.addChild( displayCard.body.front, displayCard.info );

      //// Contedor da carta a ser exibida na moldura
      frame.addChild( displayCard );

      /// Ajuste de medidas da imagem da carta
      displayCard.source.toSize.call( displayCard, frame.type );

      /// Posicionamento horizontal do conteúdo da carta e da área de informações
      [ displayCard.x, displayCard.info.x ] = [ frame.width * .015, displayCard.body.front.width + 10 ];

      // Elaboração do conteúdo da área de informações

      /// Título
      displayCard.info.cardHeading.sections.title = displayCard.info.cardHeading.addChild( buildTitle() );

      /// Seções para entes
      if( sourceCard instanceof m.Being ) {
        // Para humanoides
        if( sourceCard instanceof m.Humanoid ) {
          // Dados gerais da carta
          buildHumanoidData();

          // Estatísticas da carta
          buildHumanoidStats();
        }

        // Para fichas de criaturas
        else if( sourceCard.isToken ) {
          // Dados gerais da carta
          buildTokenData();
        }
      }

      /// Seções para equipamentos
      else if( sourceCard instanceof m.Equipment ) {
        // Dados gerais da carta
        buildEquipmentData();

        // Estatísticas da carta para armas
        if( sourceCard instanceof m.Weapon ) buildWeaponStats();
      }

      /// Seções para magias
      else if( sourceCard instanceof m.Magic ) buildMagicData();

      /// Comando
      if( sourceCard.content.stats.command ) buildCommandSections( sourceCard );

      /// Efeitos
      if( sourceCard.content.effects.description )
        displayCard.info.cardEffects.sections.description = displayCard.info.cardEffects.addChild( buildTextBlock( sourceCard.content.effects.description ) );

      /// Epígrafe
      displayCard.info.cardFlavor.sections.epigraph = displayCard.info.cardFlavor.addChild( buildTextBlock( sourceCard.content.epigraph ) );

      /// Crédito pela ilustração da carta
      if( isFieldFrame ) displayCard.info.cardFlavor.sections.artistInfo = displayCard.info.cardFlavor.addChild( buildArtistInfo() );

      // Elaboração do menu de componentes da moldura
      displayCard.componentsMenu = displayCard.addChild( this.buildComponentsMenu(
        displayCard.info.bodyComponents.filter( component => Object.keys( displayCard.info[ component.name ].sections ).length )
      ) );

      // Para molduras que não do campo, ajusta tamanho da área de informações e do menu de componentes
      if( !isFieldFrame )
        for( let component of [ 'info', 'componentsMenu' ] ) displayCard[ component ].scale.set( 1.5 );

      // Posicionamentos

      /// Dos componentes no corpo da área de informações
      positionBodyComponents();

      /// Posicionamento vertical do conteúdo da moldura
      displayCard.y = frame.height * .5 - displayCard.height * .5;

      /// Posicionamento horizontal do menu de componentes
      displayCard.componentsMenu.x = isFieldFrame ?
        frame.width - displayCard.x * 2 - displayCard.componentsMenu.width :
        frame.width * 1.5 - displayCard.x * 1.5 * 2 - displayCard.componentsMenu.width;

      /// Da seção de informações do artista, se existente
      if( displayCard.info.cardFlavor.sections.artistInfo ) {
        let artistInfo = displayCard.info.cardFlavor.sections.artistInfo;

        artistInfo.y = frame.height - displayCard.y * 2 - displayCard.info.cardFlavor.y - artistInfo.height;
      }

      // Retorna conteúdo da moldura
      return this;

      // Funções

      /// Monta título da carta a ser exibida
      function buildTitle() {
        // Identificadores
        var titleContainer = new PIXI.Container(),
            textStyle = {
              fontName: m.assets.fonts.sourceSansPro.large.name, fontSize: -22
            },
            titleText = new PIXI.BitmapText( sourceCard.content.designation.title, textStyle ),
            titleIcon = ( function () {
              // Identificadores
              var iconPath =
                sourceCard instanceof m.Being ? { super: 'races', sub: sourceCard.content.typeset.race } :
                sourceCard instanceof m.Equipment ? { super: 'equipages', sub: sourceCard.content.typeset.equipage } :
                sourceCard instanceof m.Magic ? { super: 'paths', sub: sourceCard.content.typeset.path } : null;

              // Retorna ícone do título
              return new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons[ iconPath.super ][ iconPath.sub ] ] );
            } )();

        // Inserção dos elementos
        titleContainer.addChild( titleText, titleIcon );

        // Redimensionamento do ícone
        titleIcon.oScaleByGreaterSize( 34 );

        // Posicionamento do texto
        titleText.position.set( titleIcon.width + 10, titleContainer.height * .5 - titleText.height * .5 );

        // Retorna contedor do título
        return titleContainer;
      }

      /// Monta seções de dados para humanoides
      function buildHumanoidData() {
        // Identificadores
        var cardTypeset = sourceCard.content.typeset,
            cardDataSections = displayCard.info.cardData.sections,
            cardDataRows = displayCard.info.cardData.rows = [];

        // Geração das primeiras fileiras
        for( let i = 1; i <= 4; i++ ) cardDataRows.push( displayCard.info.cardData.addChild( new PIXI.Container() ) );

        // Primeira fileira
        cardDataRows[0].addChild(
          // Raça
          cardDataSections.race = buildSingleComponentSection( {
            caption: m.languages.keywords.getTypeset( 'race' ) + ':',
            text: {
              value: m.languages.keywords.getRace( cardTypeset.race ),
              hoverText: ( function () {
                // Identificadores
                var hoverText = '',
                    cardTraits = Object.values( sourceCard.content.traits );

                // Montagem do texto suspenso

                /// Cabeçalho
                hoverText += m.languages.snippets.traitsCaption( sourceCard.content.typeset.race ) + '\n\n';

                /// Corpo
                for( let trait of cardTraits ) hoverText += `${ trait.title }\n  ${ trait.description }\n\n`;

                // Retorna texto suspenso
                return hoverText;
              } )().trimEnd(),
              hoverTextFontSize: -12
            }
          } ),
          // Ambiente
          cardDataSections.environment = buildSingleComponentSection( {
            caption: m.languages.keywords.getTypeset( 'environment' ) + ':',
            text: {
              value: m.languages.keywords.getEnvironment( cardTypeset.environment ),
              hoverText: sourceCard.summoner ?
                `Convocado por ${ sourceCard.summoner.content.designation.title } em ${ sourceCard.summoner.slot.name }` +
                ( sourceCard.isOwned ? ' (Pertence)' : '' ) : ''
            }
          } )
        );

        // Segunda fileira
        cardDataRows[1].addChild(
          // Tamanho
          cardDataSections.size = buildSingleComponentSection( {
            caption: m.languages.keywords.getTypeset( 'size' ) + ':',
            text: { value: m.languages.keywords.getSize( cardTypeset.size ) }
          } ),
          // Contagem de peso
          cardDataSections.weightScore = buildSingleComponentSection( {
            caption: m.languages.keywords.getMisc( 'weightScore' ) + ':',
            text: {
              value: sourceCard.weightScore.current.toString(),
              hoverText:
                Object.values( sourceCard.attachments ).flat().reduce( function( accumulator, current ) {
                  // Validação
                  if( !( current instanceof m.Equipment ) ) return accumulator += '';

                  // Identificadores
                  var weightModifier = m.Equipment.getWeightScoreModifier( current );

                  // Retorna pontuação de peso do equipamento
                  return accumulator += weightModifier ? `${ weightModifier } de ${ current.content.designation.title }\n`: '';
                }, '' ).trimEnd()
            }
          } )
        );

        // Ajuste de cor do texto da contagem de peso
        if( cardDataSections.weightScore.text.text >= sourceCard.weightScore.max ) cardDataSections.weightScore.text.tint = m.data.colors.red;

        // Terceira fileira
        cardDataRows[2].addChild(
          // Atuação
          cardDataSections.role = buildSingleComponentSection( {
            caption: m.languages.keywords.getTypeset( 'role' ) + ':',
            text: { value: m.languages.keywords.getRoleName( cardTypeset.role.name ) },
            icon: {
              super: 'roleTypes',
              sub: cardTypeset.role.type,
              hoverText: m.languages.keywords.getRoleType( cardTypeset.role.type, { person: true } )
            }
          } ),
          // Mãos
          cardDataSections.hands = buildSingleComponentSection( {
            caption: m.languages.keywords.getMisc( 'hands' ) + ':',
            text: { value: sourceCard.hands.available.toString() }
          } )
        );

        // Quarta fileira
        cardDataRows[3].addChild(
          // Experiência
          cardDataSections.experience = buildSingleComponentSection( {
            caption: m.languages.keywords.getTypeset( 'experience' ) + ':',
            text: { value: m.languages.keywords.getExperienceGrade( cardTypeset.experience.grade ) },
            icon: {
              super: 'experienceLevels',
              sub: cardTypeset.experience.level,
              hoverText: m.languages.keywords.getExperienceLevel( cardTypeset.experience.level.toString() )
            }
          } ),
          // Disponibilidade
          cardDataSections.availability = buildSingleComponentSection( {
            caption: m.languages.keywords.getTypeset( 'availability' ) + ':',
            text: { value: cardTypeset.availability.toString() }
          } )
        );

        // Posicionamento das seções posteriores das fileiras com duas seções
        setLatterSectionsPosition( cardDataRows.filter( row => row.children.length == 2 ) );

        // Monta seção de vinculados
        if( Object.values( sourceCard.maxAttachments ).some( amount => amount ) )
          cardDataRows.push( cardDataSections.attachments = displayCard.info.cardData.addChild( buildAttachmentsSection() ) );
      }

      /// Monta seções de dados para fichas de criaturas
      function buildTokenData() {
        // Identificadores
        var [ cardTypeset, cardStats ] = [ sourceCard.content.typeset, sourceCard.content.stats ],
            [ cardAttributes, cardEffectivity ] = [ cardStats.attributes, cardStats.effectivity ],
            cardDataSections = displayCard.info.cardData.sections,
            cardDataRows = displayCard.info.cardData.rows = [];

        // Geração das primeiras fileiras
        for( let i = 1; i <= 2; i++ ) cardDataRows.push( displayCard.info.cardData.addChild( new PIXI.Container() ) );

        // Primeira fileira
        cardDataRows[0].addChild(
          // Raça
          cardDataSections.race = buildSingleComponentSection( {
            caption: m.languages.keywords.getTypeset( 'race' ) + ':',
            text: { value: m.languages.keywords.getRace( cardTypeset.race ) }
          } ),
          // Ambiente
          cardDataSections.environment = buildSingleComponentSection( {
            caption: m.languages.keywords.getTypeset( 'environment' ) + ':',
            text: {
              value: m.languages.keywords.getEnvironment( cardTypeset.environment ),
              hoverText: sourceCard.summoner ?
                `Convocado por ${ sourceCard.summoner.content.designation.title } em ${ sourceCard.summoner.slot.name }` +
                ( sourceCard.isOwned ? ' (Pertence)' : '' ) : ''
            }
          } )
        );

        // Posicionamento da seção posterior da primeira fileira
        setLatterSectionsPosition( [ cardDataRows[0] ] );

        // Segunda fileira

        /// Montagem da seção de atributos
        cardDataRows[1].addChild(
          cardDataSections.attributes = buildMultiComponentSection( {
            caption: m.languages.keywords.getStat( 'attributes', { plural: true } ) + ':',
            components: cardAttributes.current,
            iconsKey: 'attributes',
            textsCallback: ( name ) => cardAttributes.current[ name ] != Infinity ? cardAttributes.current[ name ].toString() : '∞'
          } )
        );

        /// Configurações pós-montagem da seção de atributos
        for( let i = 0; i < cardDataSections.attributes.names.length; i++ ) {
          let name = cardDataSections.attributes.names[i],
              icon = cardDataSections.attributes.icons[i],
              text = cardDataSections.attributes.texts[i],
              [ currentValue, baseValue ] = [ cardAttributes.current[ name ], cardAttributes.base[ name ] ];

          // Ajuste de cor do texto
          if( currentValue > baseValue ) text.tint = m.data.colors.green

          else if( currentValue < baseValue ) text.tint = m.data.colors.red;

          // Textos suspensos

          /// Do ícone alvo
          icon.hoverText = m.languages.keywords.getAttribute( name );

          /// Do texto alvo
          text.hoverText = ( function () {
            // Para caso valor atual e base sejam iguais
            if( currentValue == baseValue ) return '';

            // Para caso valor base seja infinito
            if( baseValue == Infinity ) return 'Base: ∞';

            // Para os demais casos
            return 'Base: ' + baseValue.toString();
          } )();
        }

        // Efetividade
        if( Object.keys( cardStats.combativeness.fighting.weapons ).length )
          cardDataRows.push( cardDataSections.effectivity = displayCard.info.cardData.addChild( buildEffectivitySection() ) );

        // Resistências

        /// Montagem da seção renderizável
        cardDataRows.push( cardDataSections.resistances = buildResistancesSection() );

        /// Adição da seção em seu componente
        if( cardDataSections.resistances.children.length ) displayCard.info.cardData.addChild( cardDataSections.resistances );

        // Vinculados
        if( Object.values( sourceCard.maxAttachments ).some( amount => amount ) )
          cardDataRows.push( cardDataSections.attachments = displayCard.info.cardData.addChild( buildAttachmentsSection() ) );
      }

      /// Monta seções de dados para equipamentos
      function buildEquipmentData() {
        // Identificadores
        var [ cardTypeset, cardStats ] = [ sourceCard.content.typeset, sourceCard.content.stats ],
            cardDataSections = displayCard.info.cardData.sections,
            cardDataRows = displayCard.info.cardData.rows = [],
            sourceAttacher = sourceCard.attacher,
            sourceOwner = ( function () {
              // Identificadores
              let sourceOwner = sourceAttacher;

              // Busca ente a que pertence o equipamento
              while( sourceOwner && !( sourceOwner instanceof m.Being ) ) sourceOwner = sourceOwner.attacher;

              // Retorna dono
              return sourceOwner;
            } )();

        // Geração das primeiras fileiras
        for( let i = 1; i <= 4; i++ ) cardDataRows.push( displayCard.info.cardData.addChild( new PIXI.Container() ) );

        // Primeira fileira
        cardDataRows[0].addChild(
          // Equipagem
          cardDataSections.equipage = buildSingleComponentSection( {
            caption: m.languages.keywords.getTypeset( 'equipage' ) + ':',
            text: { value: m.languages.keywords.getEquipage( cardTypeset.equipage ) }
          } ),
          // Alvo
          cardDataSections.target = buildSingleComponentSection( {
            caption: m.languages.keywords.getMisc( 'target' ) + ':',
            text: {
              value: m.languages.keywords.getAttachability( cardTypeset.attachability.name ),
              hoverText: !sourceCard.isToAttach ? 'Invinculável' : !sourceAttacher ? 'Vinculável' : sourceAttacher == sourceOwner ?
                `Pertencido por ${ sourceOwner.content.designation.title } em ${ sourceOwner.slot.name }` : (
                  `Pertencido por ${ sourceOwner.content.designation.title } em ${ sourceOwner.slot.name }\n` +
                  `Vinculado a ${ sourceAttacher.content.designation.title } em ${ sourceAttacher.slot?.name ?? sourceOwner.slot.name }`
                )
            }
          } )
        );

        // Segunda fileira
        cardDataRows[1].addChild(
          // Tamanho
          cardDataSections.size = buildSingleComponentSection( {
            caption: m.languages.keywords.getTypeset( 'size' ) + ':',
            text: { value: m.languages.keywords.getSize( cardTypeset.size ) }
          } ),
          // Peso
          cardDataSections.weight = buildSingleComponentSection( {
            caption: m.languages.keywords.getTypeset( 'weight' ) + ':',
            text: { value: m.languages.keywords.getWeight( cardTypeset.weight ) }
          } )
        );

        // Terceira fileira
        thirdRow: {
          // Definição das seções

          /// Primeira
          let firstSection = sourceCard instanceof m.Weapon ?
            // Atuação
            cardDataSections.role = buildSingleComponentSection( {
              caption: m.languages.keywords.getTypeset( 'role' ) + ':',
              text: { value: m.languages.keywords.getWeapon( cardTypeset.role.name ) },
              icon: {
                super: 'roleTypes',
                sub: cardTypeset.role.type,
                hoverText: m.languages.keywords.getRoleType( cardTypeset.role.type )
              }
            } ) : sourceCard instanceof m.Garment ?
            // Cobertura
            cardDataSections.coverage = buildSingleComponentSection( {
              caption: m.languages.keywords.getStat( 'coverage' ) + ':',
              text: { value: cardStats.effectivity.current.coverage.toString() }
            } ) :
            // Uso
            cardDataSections.usage = buildSingleComponentSection( {
              caption: m.languages.keywords.getTypeset( 'usage' ) + ':',
              text: { value: m.languages.keywords.getUsage( cardTypeset.usage ) }
            } );

          /// Segunda
          let secondSection = sourceCard instanceof m.Garment ?
            // Condutividade
            cardDataSections.conductivity = buildSingleComponentSection( {
              caption: m.languages.keywords.getStat( 'conductivity' ) + ':',
              text: { value: cardStats.effectivity.current.conductivity.toString() }
            } ) :
            // Empunhadura
            cardDataSections.wielding = buildSingleComponentSection( {
              caption: m.languages.keywords.getTypeset( 'wielding' ) + ':',
              text: { value: m.languages.keywords.getWielding( cardTypeset.wielding ) }
            } );

          // Inserção dos componentes da fileira
          cardDataRows[2].addChild( firstSection, secondSection );
        }

        // Quarta fileira
        cardDataRows[3].addChild(
          // Categoria
          cardDataSections.grade = buildSingleComponentSection( {
            caption: m.languages.keywords.getTypeset( 'grade' ) + ':',
            text: { value: m.languages.keywords.getEquipmentGrade( cardTypeset.grade ) }
          } ),
          // Disponibilidade
          cardDataSections.availability = buildSingleComponentSection( {
            caption: m.languages.keywords.getTypeset( 'availability' ) + ':',
            text: { value: cardTypeset.availability.toString() }
          } )
        );

        // Posicionamento das seções posteriores das fileiras com duas seções
        setLatterSectionsPosition( cardDataRows.filter( row => row.children.length == 2 ) );

        // Monta fileira final

        /// Para armas
        if( sourceCard instanceof m.Weapon )
          cardDataRows.push( cardDataSections.attachments = displayCard.info.cardData.addChild( buildAttachmentsSection() ) )

        /// Para trajes
        else if( sourceCard instanceof m.Garment ) {
          // Identificadores
          let cardResistances = cardStats.effectivity.current.resistances;

          // Montagem da seção renderizável
          cardDataSections.resistances = Object.values( cardResistances ).some( value => value ) ?
            buildMultiComponentSection( {
              caption: m.languages.keywords.getStat( 'resistances', { plural: true } ) + ':',
              components: cardResistances,
              componentsFilter: ( name ) => cardResistances[ name ],
              iconsKey: 'damages',
              textsCallback: ( name ) => cardResistances[ name ] != Infinity ? cardResistances[ name ].toString() : '∞'
            } ) : new PIXI.Container();

          // Para caso seção tenha conteúdo
          if( cardDataSections.resistances.children.length ) {
            // Adição da seção em seu componente
            cardDataRows.push( displayCard.info.cardData.addChild( cardDataSections.resistances ) );

            // Configurações pós-montagem
            for( let i = 0; i < cardDataSections.resistances.names.length; i++ ) {
              let name = cardDataSections.resistances.names[i],
                  icon = cardDataSections.resistances.icons[i],
                  text = cardDataSections.resistances.texts[i],
                  [ currentValue, baseValue ] = [ cardResistances[ name ], cardStats.effectivity.base.resistances[ name ] ];

              // Ajuste de cor do texto
              if( currentValue > baseValue ) text.tint = m.data.colors.green

              else if( currentValue < baseValue ) text.tint = m.data.colors.red;

              // Textos suspensos

              /// Do ícone alvo
              icon.hoverText = 'Contra ' + m.languages.keywords.getDamage( name );

              /// Do texto alvo
              text.hoverText = ( function () {
                // Para caso valor atual e base sejam iguais
                if( currentValue == baseValue ) return '';

                // Para caso valor base seja infinito
                if( baseValue == Infinity ) return 'Base: ∞';

                // Para os demais casos
                return 'Base: ' + baseValue.toString();
              } )();
            }
          }
        }
      }

      /// Monta seções de dados para magias
      function buildMagicData() {
        // Identificadores
        var [ cardTypeset, cardStats ] = [ sourceCard.content.typeset, sourceCard.content.stats ],
            cardDataSections = displayCard.info.cardData.sections,
            cardDataRows = displayCard.info.cardData.rows = [];

        // Geração das fileiras
        for( let i = 1; i <= 4; i++ ) cardDataRows.push( displayCard.info.cardData.addChild( new PIXI.Container() ) );

        // Primeira fileira
        cardDataRows[0].addChild(
          // Senda
          cardDataSections.path = buildSingleComponentSection( {
            caption: m.languages.keywords.getTypeset( 'path' ) + ':',
            text: { value: m.languages.keywords.getPath( cardTypeset.path ) }
          } ),
          // Alvo
          cardDataSections.target = buildSingleComponentSection( {
            caption: m.languages.keywords.getMisc( 'target' ) + ':',
            text: {
              value: m.languages.keywords.getAttachability( cardTypeset.attachability?.name ),
              hoverText: ( (
                sourceCard.channeler ? `Pertencido por ${ sourceCard.channeler.content.designation.title } em ${ sourceCard.channeler.slot.name }` : ''
              ) + (
                sourceCard.attacher ?
                  `\nVinculado a ${ sourceCard.attacher.content.designation.title } em ${ sourceCard.attacher.slot?.name ?? sourceCard.attacher.summoner.slot.name }` :
                sourceCard.isToAttach ? '\nVinculável' : '\nInvinculável'
              ) ).trimStart()
            }
          } )
        );

        // Segunda fileira
        cardDataRows[1].addChild(
          // Polaridade
          cardDataSections.polarity = buildSingleComponentSection( {
            caption: m.languages.keywords.getTypeset( 'polarity' ) + ':',
            text: {
              value: m.languages.keywords.getPolarity( cardTypeset.polarity ),
              hoverText: sourceCard.oppositeMagic ? `Magia oposta: ${ new sourceCard.oppositeMagic().content.designation.title }` : ''
            }
          } ),
          // Alcance
          cardDataSections.range = buildSingleComponentSection( {
            caption: m.languages.keywords.getStat( 'range' ) + ':',
            text: {
              value: cardStats.current.range,
              hoverText: cardStats.current.range != cardStats.base.range ? `Base: ${ cardStats.base.range }` : ''
            }
          } )
        );

        // Se aplicável, ajusta cor da seção de alcance a partir da diferença entre seu valor atual e o base
        if( cardStats.current.range != cardStats.base.range ) {
          // Identificadores
          let [ currentRange, baseRange ] = [ cardStats.current.range, cardStats.base.range ],
              [ currentDigit, baseDigit ] = [ currentRange.slice( currentRange.search( /\d/ ) ), baseRange.slice( baseRange.search( /\d/ ) ) ];

          // Ajuste de cor
          cardDataSections.range.text.tint = currentDigit > baseDigit ? m.data.colors.green : m.data.colors.red;
        }

        // Terceira fileira
        cardDataRows[2].addChild(
          // Custo de fluxo
          cardDataSections.flowCost = buildSingleComponentSection( {
            caption: m.languages.keywords.getStat( 'flowCost' ) + ':',
            text: {
              value: ( function () {
                // Identificadores
                var [ textsArray, currentFlowCost ] = [ [], cardStats.current.flowCost ];

                // Exibição do custo de canalização
                textsArray.push( { channelCost: currentFlowCost.toChannel.toString() } );

                // Se não houver custo de sustentação, retorna arranjo de textos
                if( !currentFlowCost.toSustain ) return textsArray;

                // Exibição do conteúdo antes do custo de sustentação
                textsArray.push( { beforeSustainCost: ' + ' } );

                // Exibição do custo de sustentação
                textsArray.push( { sustainCost: currentFlowCost.toSustain.toString() } );

                // Retorna arranjo de textos
                return textsArray;
              } )(),
              hoverText: ( function () {
                // Identificadores
                var [ text, currentFlowCost, baseFlowCost ] = [ '', cardStats.current.flowCost, cardStats.base.flowCost ];

                // Texto a ser incondicionalmente exibido
                text += `Segmentos para canalização: ${ currentFlowCost.toChannel }`;

                // Para caso valor atual de custo para canalização seja diferente do original
                if( currentFlowCost.toChannel != baseFlowCost.toChannel ) text += ` (Base: ${ baseFlowCost.toChannel })`;

                // Para caso haja custo para sustentação
                if( baseFlowCost.toSustain ) {
                  // Acrescenta ao texto custo atual de sustentação
                  text += `\nSegmentos para sustentação: ${ currentFlowCost.toSustain }`;

                  // Para caso valor atual de custo para sustentação seja diferente do original
                  if( currentFlowCost.toSustain != baseFlowCost.toSustain ) text += ` (Base: ${ baseFlowCost.toSustain })`;
                }

                // Retorna texto
                return text;
              } )()
            }
          } ),
          // Custo de mana
          cardDataSections.manaCost = buildSingleComponentSection( {
            caption: m.languages.keywords.getStat( 'manaCost' ) + ':',
            text: {
              value: ( function () {
                // Identificadores
                var [ textsArray, currentManaCost ] = [ [], cardStats.current.manaCost ];

                // Exibição do custo mínimo de canalização
                textsArray.push( { channelMinCost: currentManaCost.toChannel.min.toString() } );

                // Para caso custo máximo seja distinto do mínimo
                if( currentManaCost.toChannel.min != currentManaCost.toChannel.max ) {
                  // Exibição do separador de custo
                  textsArray.push( { channelCostSeparator: '–' } );

                  // Exibição do custo máximo de canalização
                  textsArray.push( { channelMaxCost: currentManaCost.toChannel.max.toString() } );
                }

                // Se não houver custo de sustentação, retorna arranjo de textos
                if( !currentManaCost.toSustain ) return textsArray;

                // Exibição do conteúdo antes do custo de sustentação
                textsArray.push( { beforeSustainCost: ' + ' } );

                // Exibição do custo de sustentação
                textsArray.push( { sustainCost: currentManaCost.toSustain.toString() } );

                // Se custo máximo de uso for vinte, retorna arranjo de textos
                if( currentManaCost.maxUsage == 20 ) return textsArray;

                // Exibição do conteúdo antes do custo máximo de uso
                textsArray.push( { beforeMaxUsage: ' (' } );

                // Exibição do custo máximo de uso
                textsArray.push( { maxUsage: currentManaCost.maxUsage.toString() } );

                // Exibição do conteúdo depois do custo máximo de uso
                textsArray.push( { afterMaxUsage: ')' } );

                // Retorna arranjo de textos
                return textsArray;
              } )(),
              hoverText: ( function () {
                // Identificadores
                var [ text, currentManaCost, baseManaCost ] = [ '', cardStats.current.manaCost, cardStats.base.manaCost ];

                // Exibição do custo de mana mínimo para canalização
                text += `Custo mínimo para canalização: ${ currentManaCost.toChannel.min }`;

                // Acrescenta custo de mana mínimo original, se diferente
                if( currentManaCost.toChannel.min != baseManaCost.toChannel.min ) text += ` (Base: ${ baseManaCost.toChannel.min })`;

                // Exibição do custo de mana máximo para canalização
                text += `\nCusto máximo para canalização: ${ currentManaCost.toChannel.max }`;

                // Acrescenta custo de mana máximo original, se diferente
                if( currentManaCost.toChannel.max != baseManaCost.toChannel.max ) text += ` (Base: ${ baseManaCost.toChannel.max })`;

                // Se não houver custo de sustentação, retorna texto
                if( !baseManaCost.toSustain ) return text;

                // Exibição do custo de sustentação
                text += `\nCusto para sustentação: ${ currentManaCost.toSustain }`;

                // Acrescenta custo de sustentação original, se diferente
                if( currentManaCost.toSustain != baseManaCost.toSustain ) text += ` (Base: ${ baseManaCost.toSustain })`;

                // Exibição do custo máximo de uso
                text += `\nCusto máximo de uso: ${ currentManaCost.maxUsage }`;

                // Acrescenta custo máximo de uso original, se diferente
                if( currentManaCost.maxUsage != baseManaCost.maxUsage ) text += ` (Base: ${ baseManaCost.maxUsage })`;

                // Retorna texto
                return text;
              } )()
            }
          } )
        );

        // Ajuste de cor do texto das seções
        changeTextTint: {
          // Identificadores
          let [ flowCostSections, manaCostSections ] = [ cardDataSections.flowCost.text.sections, cardDataSections.manaCost.text.sections ],
              flowObject = {
                'channelCost': [ 'toChannel' ], 'sustainCost': [ 'toSustain' ]
              },
              manaObject = {
                'channelMinCost': [ 'toChannel', 'min' ], 'channelMaxCost': [ 'toChannel', 'max' ], 'sustainCost': [ 'toSustain' ], 'maxUsage': [ 'maxUsage' ]
              };

          // Atualização de cor para seções do custo de fluxo
          for( let sectionName in flowObject ) {
            // Filtra seções que não existem
            if( !flowCostSections[ sectionName ] ) continue;

            // Captura valor atual e original da estatística alvo
            let currentStat = flowObject[ sectionName ].reduce( ( accumulator, current ) => accumulator[ current ], cardStats.current.flowCost ),
                baseStat = flowObject[ sectionName ].reduce( ( accumulator, current ) => accumulator[ current ], cardStats.base.flowCost );

            // Filtra estatísticas iguais
            if( currentStat == baseStat ) continue;

            // Aplica mudança de cor
            flowCostSections[ sectionName ].tint = currentStat < baseStat ? m.data.colors.green : m.data.colors.red;
          }

          // Atualização de cor para seções do custo de mana
          for( let sectionName in manaObject ) {
            // Filtra seções que não existem
            if( !manaCostSections[ sectionName ] ) continue;

            // Captura valor atual e original da estatística alvo
            let currentStat = manaObject[ sectionName ].reduce( ( accumulator, current ) => accumulator[ current ], cardStats.current.manaCost ),
                baseStat = manaObject[ sectionName ].reduce( ( accumulator, current ) => accumulator[ current ], cardStats.base.manaCost );

            // Filtra estatísticas iguais
            if( currentStat == baseStat ) continue;

            // Aplica mudança de cor segundo seção
            manaCostSections[ sectionName ].tint =
              [ 'channelMinCost', 'sustainCost' ].includes( sectionName ) ?
                ( currentStat < baseStat ? m.data.colors.green : m.data.colors.red ) :
                ( currentStat < baseStat ? m.data.colors.red : m.data.colors.green );
          }
        }

        // Quarta fileira
        cardDataRows[3].addChild(
          // Duração
          cardDataSections.duration = buildSingleComponentSection( {
            caption: m.languages.keywords.getTypeset( 'duration' ) + ':',
            text: { value: m.languages.keywords.getDuration( cardTypeset.duration ) }
          } ),
          // Varia seção em função da tela
          m.GameScreen.current instanceof m.BoardScreen ?
            // Potência
            cardDataSections.potency = buildSingleComponentSection( {
              caption: m.languages.keywords.getStat( 'potency' ) + ':',
              text: {
                value: cardStats.current.potency.toString(),
                hoverText: ( function () {
                  // Identificadores
                  var hoverText = '',
                      [ currentPotency, basePotency ] = [ cardStats.current.potency, cardStats.base.potency ];

                  // Exibição do custo de persistência, se aplicável
                  if( cardTypeset.duration == 'persistent' ) hoverText += 'Custo de persistência: ' + (
                    sourceCard.isDynamicPersistence && !cardStats.current.manaCost.toPersist ? 'Dinâmico' : cardStats.current.manaCost.toPersist.toString()
                  );

                  // Encerra função caso potência atual seja igual à base
                  if( currentPotency == basePotency ) return hoverText;

                  // Adiciona a texto suspenso potência base
                  hoverText = `Base: ${ basePotency }\n` + hoverText;

                  // Retorna texto suspenso
                  return hoverText;
                } )().trimEnd()
              }
            } ) :
            // Disponibilidade
            cardDataSections.availability = buildSingleComponentSection( {
              caption: m.languages.keywords.getTypeset( 'availability' ) + ':',
              text: { value: cardTypeset.availability.toString() }
            } )
        );

        // Se aplicável, ajusta cor da seção de potência a partir da diferença entre seu valor atual e o base
        if( cardDataSections.potency && cardStats.current.potency != cardStats.base.potency )
          cardDataSections.potency.text.tint = cardStats.current.potency > cardStats.base.potency ? m.data.colors.green : m.data.colors.red;

        // Posicionamento das seções posteriores das fileiras com duas seções
        setLatterSectionsPosition( cardDataRows.filter( row => row.children.length == 2 ) );

        // Monta seção de vinculados
        cardDataRows.push( cardDataSections.attachments = displayCard.info.cardData.addChild( buildAttachmentsSection() ) );
      }

      /// Monta seções de estatísticas para humanoides
      function buildHumanoidStats() {
        // Identificadores
        var cardStats = sourceCard.content.stats,
            [ cardAttributes, cardFighting, cardChanneling ] = [ cardStats.attributes, cardStats.combativeness.fighting, cardStats.combativeness.channeling ],
            cardEffectivity = cardStats.effectivity,
            cardStatsSections = displayCard.info.cardStats.sections;

        // Atributos

        /// Montagem da seção renderizável
        cardStatsSections.attributes = displayCard.info.cardStats.addChild( buildMultiComponentSection( {
          caption: m.languages.keywords.getStat( 'attributes', { plural: true } ) + ':',
          components: cardAttributes.current,
          iconsKey: 'attributes',
          textsCallback: ( name ) => cardAttributes.current[ name ] != Infinity ? cardAttributes.current[ name ].toString() : '∞'
        } ) );

        /// Configurações pós-montagem
        for( let i = 0; i < cardStatsSections.attributes.names.length; i++ ) {
          let name = cardStatsSections.attributes.names[i],
              icon = cardStatsSections.attributes.icons[i],
              text = cardStatsSections.attributes.texts[i],
              [ currentValue, baseValue ] = [ cardAttributes.current[ name ], cardAttributes.base[ name ] ];

          // Ajuste de cor do texto
          if( currentValue > baseValue ) text.tint = m.data.colors.green

          else if( currentValue < baseValue ) text.tint = m.data.colors.red;

          // Textos suspensos

          /// Do ícone alvo
          icon.hoverText = m.languages.keywords.getAttribute( name );

          /// Do texto alvo
          text.hoverText = ( function () {
            // Para caso valor atual e base sejam iguais
            if( currentValue == baseValue ) return '';

            // Para caso valor base seja infinito
            if( baseValue == Infinity ) return 'Base: ∞';

            // Para os demais casos
            return 'Base: ' + baseValue.toString();
          } )();
        }

        // Luta
        if( cardFighting ) {
          // Montagem da seção renderizável
          cardStatsSections.fighting = displayCard.info.cardStats.addChild( buildMultiComponentSection( {
            caption: m.languages.keywords.getStat( 'fighting' ) + ':',
            components: cardFighting.weapons,
            iconsKey: 'weapons',
            textsCallback: ( name ) => cardFighting.weapons[ name ].skill.toString()
          } ) );

          // Configurações pós-montagem
          for( let i = 0; i < cardStatsSections.fighting.names.length; i++ ) {
            let name = cardStatsSections.fighting.names[i],
                icon = cardStatsSections.fighting.icons[i],
                text = cardStatsSections.fighting.texts[i],
                baseStat = cardFighting.weapons[ name ].baseSkill;

            // Ajuste de cor do texto
            if( text.text > baseStat ) text.tint = m.data.colors.green;

            // Textos suspensos

            /// Do ícone alvo
            icon.hoverText = m.languages.keywords.getWeapon( name, { plural: true } );

            /// Do texto alvo
            text.hoverText = text.text != baseStat ? 'Base: ' + baseStat.toString() : '';
          }
        }

        // Canalização
        if( cardChanneling ) {
          // Montagem da seção renderizável
          cardStatsSections.channeling = displayCard.info.cardStats.addChild( buildMultiComponentSection( {
            caption: m.languages.keywords.getStat( 'channeling' ) + ':',
            components: cardChanneling.paths,
            componentsFilter: ( name ) => cardChanneling.paths[ name ].skill,
            iconsKey: 'paths',
            textsCallback: ( name ) => cardChanneling.paths[ name ].skill.toString()
          } ) );

          // Configurações pós-montagem
          for( let i = 0; i < cardStatsSections.channeling.names.length; i++ ) {
            let name = cardStatsSections.channeling.names[i],
                icon = cardStatsSections.channeling.icons[i],
                text = cardStatsSections.channeling.texts[i],
                pathPolarity = cardChanneling.paths[ name ].polarity;

            // Textos suspensos

            /// Do ícone alvo
            icon.hoverText = m.languages.keywords.getPath( name );

            /// Do texto alvo
            text.hoverText =
              //// Mana da senda atual
              `Mana da senda: ${ cardChanneling.mana.current[ name ] }` +

              //// Mana da senda base
              ( cardChanneling.mana.current[ name ] == cardChanneling.mana.base[ name ] ? '' : ` (Base: ${ cardChanneling.mana.base[ name ] })` ) +

              //// Mana total atual
              `\nMana total: ${ cardChanneling.mana.current.total }` +

              //// Mana total base
              ( cardChanneling.mana.current.total == cardChanneling.mana.base.total ? '' : ` (Base: ${ cardChanneling.mana.base.total })` );

            // Adendo para sendas polares
            if( [ 'positive', 'negative' ].includes( pathPolarity ) ) {
              // Ajusta cor do texto segundo polaridade da senda
              text.tint = pathPolarity == 'positive' ? m.data.colors.green : m.data.colors.red;

              // Acrescenta polaridade em texto suspenso do ícone
              icon.hoverText += ` (${ m.languages.keywords.getPolarity( pathPolarity ) })`;
            }
          }
        }

        // Efetividade

        /// Montagem da seção renderizável
        cardStatsSections.effectivity = displayCard.info.cardStats.addChild( buildEffectivitySection() );

        // Resistências

        /// Montagem da seção renderizável
        cardStatsSections.resistances = buildResistancesSection();

        /// Adição da seção em seu componente, se com conteúdo
        if( cardStatsSections.resistances.children.length ) displayCard.info.cardStats.addChild( cardStatsSections.resistances );
      }

      /// Monta seções de estatísticas para armas
      function buildWeaponStats() {
        // Identificadores
        var cardEffectivity = sourceCard.content.stats.effectivity,
            [ cardAttacks, cardDefenses ] = [ cardEffectivity.current.attacks, cardEffectivity.current.defenses ],
            attacksArray = displayCard.info.cardStats.sections.attacks = [],
            defensesArray = displayCard.info.cardStats.sections.defenses = [];

        // Ataques
        cardAttacks.forEach( function ( attack, index ) {
          // Montagem de estatísticas gerais da seção renderizável
          attacksArray.push( displayCard.info.cardStats.addChild( buildMultiComponentSection( {
            caption: m.languages.keywords.getManeuver( attack.name ) + ':',
            components: attack,
            componentsFilter: ( name ) => ![ 'name', 'damage' ].includes( name ),
            iconsKey: 'stats',
            textsCallback: ( name ) => attack[ name ].toString()
          } ) ) );

          // Captura seção de ataque atual
          let attackSection = attacksArray[ index ];

          // Montagem das estatísticas de dano da seção renderizável
          buildMultiComponentSection( {
            insertInto: { section: attackSection, position: 1 },
            components: attack.damage,
            iconsKey: 'damages',
            textsCallback: ( name ) => attack.damage[ name ].toString()
          } );

          // Configurações pós-montagem
          for( let i = 0; i < attackSection.names.length; i++ ) {
            let name = attackSection.names[i],
                icon = attackSection.icons[i],
                text = attackSection.texts[i],
                baseStat = name in attack.damage ? cardEffectivity.base.attacks[ index ].damage[ name ] : cardEffectivity.base.attacks[ index ][ name ],
                iconHoverText = name in attack.damage ? 'Dano de ' + m.languages.keywords.getDamage( name ) : m.languages.keywords.getStat( name );

            // Ajuste de cor do texto
            if( text.text > baseStat ) text.tint = m.data.colors.green

            else if( text.text < baseStat ) text.tint = m.data.colors.red;

            // Textos suspensos

            /// Do ícone alvo
            icon.hoverText = iconHoverText;

            /// Do texto alvo
            text.hoverText = text.text != baseStat ? 'Base: ' + baseStat.toString() : '';
          }
        } );

        // Defesas
        cardDefenses.forEach( function ( defense, index ) {
          // Montagem da seção renderizável
          defensesArray.push( displayCard.info.cardStats.addChild( buildMultiComponentSection( {
            caption: m.languages.keywords.getManeuver( defense.name ) + ':',
            components: defense,
            componentsFilter: ( name ) => name != 'name',
            iconsKey: 'stats',
            textsCallback: ( name ) => defense[ name ].toString()
          } ) ) );

          // Captura seção de ataque atual
          let defenseSection = defensesArray[ index ];

          // Configurações pós-montagem
          for( let i = 0; i < defenseSection.names.length; i++ ) {
            let name = defenseSection.names[i],
                icon = defenseSection.icons[i],
                text = defenseSection.texts[i],
                baseStat = cardEffectivity.base.defenses[ index ][ name ];

            // Ajuste de cor do texto
            if( text.text > baseStat ) text.tint = m.data.colors.green

            else if( text.text < baseStat ) text.tint = m.data.colors.red;

            // Textos suspensos

            /// Do ícone alvo
            icon.hoverText = m.languages.keywords.getStat( name );

            /// Do texto alvo
            text.hoverText = text.text != baseStat ? 'Base: ' + baseStat.toString() : '';
          }
        } );
      }

      /// Monta seções do comando
      function buildCommandSections( commander ) {
        // Identificadores
        var scopes = commander.content.stats.command.scopes,
            [ creatures, equipments ] = [ commander.deck?.cards.creatures ?? [], commander.deck?.cards.equipments ?? [] ],
            commandSections = displayCard.info.cardCommand.sections;

        // Seção dos tipos primitivos

        /// Montagem
        commandSections.primitiveType = displayCard.info.cardCommand.addChild( buildMultiComponentSection( {
          caption: m.languages.keywords.getMisc( 'primitiveType' ) + ':',
          components: { creature: null, equipment: null, magic: null },
          componentsFilter: ( name ) => scopes[ name ].total.max > 0,
          iconsKey: 'primitiveTypes',
          textsCallback: commander.deck ? ( name ) => commander.deck.cards[ name + 's' ].length.toString() : () => '0'
        } ) );

        /// Configurações pós-montagem
        for( let i = 0; i < commandSections.primitiveType.names.length; i++ ) {
          let name = commandSections.primitiveType.names[i],
              icon = commandSections.primitiveType.icons[i],
              text = commandSections.primitiveType.texts[i];

          // Ajuste de cor do texto
          if( text.text < scopes[ name ].total.min || text.text > scopes[ name ].total.max ) text.tint = m.data.colors.red

          else if( text.text == scopes[ name ].total.max ) text.tint = m.data.colors.green;

          // Textos suspensos

          /// Do ícone alvo
          icon.hoverText = m.languages.keywords.getPrimitiveType( name, { plural: true } );

          /// Do texto alvo
          text.hoverText = getTextsHoverText( scopes[ name ].total );
        }

        // Seção da raça

        /// Montagem
        commandSections.race = displayCard.info.cardCommand.addChild( buildMultiComponentSection( {
          caption: m.languages.keywords.getTypeset( 'race' ) + ':',
          components: scopes.creature.race,
          componentsFilter: ( name ) => scopes.creature.race[ name ].max > 0,
          iconsKey: 'races',
          textsCallback: ( name ) => creatures.filter( creature => creature.content.typeset.race == name ).length.toString()
        } ) );

        /// Configurações pós-montagem
        for( let i = 0; i < commandSections.race.names.length; i++ ) {
          let name = commandSections.race.names[i],
              icon = commandSections.race.icons[i],
              text = commandSections.race.texts[i];

          // Ajuste de cor do texto
          if( text.text < scopes.creature.race[ name ].min || text.text > scopes.creature.race[ name ].max ) text.tint = m.data.colors.red

          else if( text.text == scopes.creature.race[ name ].max ) text.tint = m.data.colors.green;

          // Textos suspensos

          /// Do ícone alvo
          icon.hoverText = m.languages.keywords.getRace( name, { plural: true } );

          /// Do texto alvo
          text.hoverText = getTextsHoverText( scopes.creature.race[ name ] );
        }

        // Seção do tipo de atuação

        /// Montagem
        commandSections.roleType = displayCard.info.cardCommand.addChild( buildMultiComponentSection( {
          caption: m.languages.keywords.getTypeset( 'roleType' ) + ':',
          components: scopes.creature.roleType,
          componentsFilter: ( name ) => scopes.creature.roleType[ name ].max > 0,
          iconsKey: 'roleTypes',
          textsCallback: ( name ) => creatures.filter( creature => creature.content.typeset.role.type == name ).length.toString()
        } ) );

        /// Configurações pós-montagem
        for( let i = 0; i < commandSections.roleType.names.length; i++ ) {
          let name = commandSections.roleType.names[i],
              icon = commandSections.roleType.icons[i],
              text = commandSections.roleType.texts[i];

          // Ajuste de cor do texto
          if( text.text < scopes.creature.roleType[ name ].min || text.text > scopes.creature.roleType[ name ].max ) text.tint = m.data.colors.red

          else if( text.text == scopes.creature.roleType[ name ].max ) text.tint = m.data.colors.green;

          // Textos suspensos

          /// Do ícone alvo
          icon.hoverText = m.languages.keywords.getRoleType( name, { person: true, plural: true } );

          /// Do texto alvo
          text.hoverText = getTextsHoverText( scopes.creature.roleType[ name ] );
        }

        // Seção do nível de experiência

        /// Montagem
        commandSections.experienceLevel = displayCard.info.cardCommand.addChild( buildMultiComponentSection( {
          caption: m.languages.keywords.getTypeset( 'experienceLevel' ) + ':',
          components: scopes.creature.experienceLevel,
          componentsFilter: ( name ) => scopes.creature.experienceLevel[ name ].max > 0,
          iconsKey: 'experienceLevels',
          textsCallback: ( name ) => creatures.filter( creature => creature.content.typeset.experience.level == name ).length.toString()
        } ) );

        /// Definição dos textos suspensos
        for( let i = 0; i < commandSections.experienceLevel.names.length; i++ ) {
          let name = commandSections.experienceLevel.names[i],
              icon = commandSections.experienceLevel.icons[i],
              text = commandSections.experienceLevel.texts[i];

          // Ajuste de cor do texto
          if( text.text < scopes.creature.experienceLevel[ name ].min || text.text > scopes.creature.experienceLevel[ name ].max ) text.tint = m.data.colors.red

          else if( text.text == scopes.creature.experienceLevel[ name ].max ) text.tint = m.data.colors.green;

          // Textos suspensos

          /// Do ícone alvo
          icon.hoverText = m.languages.keywords.getExperienceLevel( name );

          /// Do texto alvo
          text.hoverText = getTextsHoverText( scopes.creature.experienceLevel[ name ] );
        }

        // Seção da categoria de equipamentos
        if( Object.values( scopes.equipment.grade ).some( amount => amount.max > 0 ) ) {
          // Montagem
          commandSections.grade = displayCard.info.cardCommand.addChild( buildMultiComponentSection( {
            caption: m.languages.keywords.getTypeset( 'grade' ) + ':',
            components: scopes.equipment.grade,
            componentsFilter: ( name ) => scopes.equipment.grade[ name ].max > 0,
            iconsKey: 'equipmentsGrade',
            textsCallback: ( name ) => equipments.filter( equipment => equipment.content.typeset.grade == name ).length.toString()
          } ) );

          // Definição dos textos suspensos
          for( let i = 0; i < commandSections.grade.names.length; i++ ) {
            let name = commandSections.grade.names[i],
                icon = commandSections.grade.icons[i],
                text = commandSections.grade.texts[i];

            // Ajuste de cor do texto
            if( text.text < scopes.equipment.grade[ name ].min || text.text > scopes.equipment.grade[ name ].max ) text.tint = m.data.colors.red

            else if( text.text == scopes.equipment.grade[ name ].max ) text.tint = m.data.colors.green;

            // Textos suspensos

            /// Do ícone alvo
            icon.hoverText = m.languages.keywords.getEquipmentGrade( name );

            /// Do texto alvo
            text.hoverText = getTextsHoverText( scopes.equipment.grade[ name ] );
          }
        }

        // Retorna texto suspenso de texto do escopo passado
        function getTextsHoverText( scope ) {
          return `${ m.languages.snippets.min() }: ${ scope.min.toString() }\n` +
                 `${ m.languages.snippets.max() }: ${ scope.max == Infinity ? '∞' : scope.max.toString() }` +
                 ( scope.constraint.description ? '\n' + scope.constraint.description : '' );
        }
      }

      /// Monta seção sobre ilustrador da carta a ser exibida
      function buildArtistInfo() {
        // Identificadores
        var artistContainer = new PIXI.Container(),
            textStyle = {
              fontName: m.assets.fonts.sourceSansPro.default.name,
              fontSize: isFieldFrame ? -15 : -16
            },
            artistText = new PIXI.BitmapText( `Imagem feita por ${ m.data.creators.getImageArtist( sourceCard.content.image ) }`, textStyle );

        // Inserção do texto sobre artista da imagem
        artistContainer.addChild( artistText );

        // Retorna contedor do artista
        return artistContainer;
      }

      /// Monta seção de uma legenda e um componente
      function buildSingleComponentSection( config ) {
        // Identificadores
        var sectionContainer = new PIXI.Container(),
            textStyle = {
              fontName: m.assets.fonts.sourceSansPro.default.name,
              fontSize: isFieldFrame ? -15 : -16
            },
            textsArray = Array.isArray( config.text.value ) ? config.text.value : null,
            sectionCaption = new PIXI.BitmapText( config.caption, textStyle ),
            sectionText = textsArray ? new PIXI.Container() : new PIXI.BitmapText( config.text.value, textStyle ),
            sectionIcon = config.icon ? new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons[ config.icon.super ][ config.icon.sub ] ] ) : null,
            marginX = 5;

        // Inserção dos elementos

        /// Legenda e texto
        sectionContainer.addChild( sectionCaption, sectionText );

        /// Ícone
        if( sectionIcon ) sectionContainer.addChild( sectionIcon );

        /// Subtextos da seção de texto, caso ela seja um contedor
        if( textsArray ) textsArray.forEach( function ( text, index )  {
          // Identificadores
          var textEntry = Object.entries( text )[0],
              bitmapText = new PIXI.BitmapText( textEntry[1], textStyle ),
              lastText = index ? sectionText.getChildAt( index - 1 ) : null;

          // Criação da seção de textos
          sectionText.sections ??= {};

          // Inserção do texto em seu contedor
          sectionText.addChild( bitmapText );

          // Posiciona texto em seu contedor
          bitmapText.x = lastText ? lastText.x + lastText.width : 0;

          // Captura do fragmento de texto por sua seção
          sectionText.sections[ textEntry[0] ] = bitmapText;
        } );

        // Redimensionamento do ícone
        sectionIcon?.oScaleByGreaterSize( 18 );

        // Posicionamento dos elementos

        /// Texto
        sectionText.position.set( sectionCaption.x + sectionCaption.width + marginX, sectionContainer.height * .5 - sectionText.height * .5 );

        /// Ícone
        sectionIcon?.position.set( sectionText.x + sectionText.width + marginX, sectionContainer.height * .5 - sectionIcon.height * .5 );

        // Captura de elementos pelo contedor
        [ sectionContainer.caption, sectionContainer.text, sectionContainer.icon ] = [ sectionCaption, sectionText, sectionIcon ];

        // Para caso elementos contenham um texto suspenso
        for( let elementName of [ 'text', 'icon' ] ) {
          // Filtra elementos sem texto suspenso
          if( !config[ elementName ] || !( 'hoverText' in config[ elementName ] ) ) continue;

          // Torna elemento interativo
          sectionContainer[ elementName ].interactive = true;

          // Define texto suspenso
          sectionContainer[ elementName ].hoverText = config[ elementName ].hoverText;

          // Define nome para o texto suspenso
          sectionContainer[ elementName ].hoverTextName = `${ frame.name }-toggleableContent-hover-text`;

          // Define tamanho da fonte do texto suspenso
          sectionContainer[ elementName ].hoverTextFontSize = config[ elementName ].hoverTextFontSize ?? -11;

          // Adiciona evento para exibição do texto suspenso
          sectionContainer[ elementName ].addListener( 'mouseover', m.app.showHoverText );
        }

        // Retorna contedor da seção
        return sectionContainer;
      }

      /// Monta seção de uma legenda e múltiplos componentes
      function buildMultiComponentSection( config ) {
        // Identificadores
        var sectionContainer = new PIXI.Container(),
            textStyle = {
              fontName: m.assets.fonts.sourceSansPro.default.name,
              fontSize: isFieldFrame ? -15 : -16
            },
            sectionCaption = !config.insertInto ? new PIXI.BitmapText( config.caption, textStyle ) : config.insertInto.section.caption,
            componentNames = !config.componentsFilter ? Object.keys( config.components ) : Object.keys( config.components ).filter( config.componentsFilter ),
            componentContainers = componentNames.map( () => new PIXI.Container() ),
            componentIcons = componentNames.map( name => new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons[ config.iconsKey ][ name ] ] ) ),
            componentTexts = componentNames.map( name => new PIXI.BitmapText( config.textsCallback( name ), textStyle ) ),
            marginX = 10;

        // Inserção da legenda
        if( !config.insertInto ) sectionContainer.addChild( sectionCaption );

        // Iteração por contedores de componentes
        for( let i = 0; i < componentContainers.length; i++ ) {
          // Captura último contedor
          let previousContainer = componentContainers[ i - 1 ];

          // Inserção dos elementos

          /// Componente em seu contedor
          componentContainers[i].addChild( componentTexts[i], componentIcons[i] );

          /// Contedor do componente no contedor da seção
          sectionContainer.addChild( componentContainers[i] );

          // Redimensionamento do ícone do componente
          componentIcons[i].oScaleByGreaterSize( 18 );

          // Posicionamento do componente

          /// Ícone
          componentIcons[i].position.set( 0, componentContainers[i].height * .5 - componentIcons[i].height * .5 );

          /// Texto
          componentTexts[i].position.set( componentIcons[i].width + 4, componentContainers[i].height * .5 - componentTexts[i].height * .5 );

          /// Contedor
          isFieldFrame ?
            componentContainers[i].position.set(
              previousContainer ? previousContainer.position.x + previousContainer.width + marginX : 0,
              sectionCaption.y + sectionCaption.height + 2
            ) :
            componentContainers[i].position.x =
              previousContainer ? previousContainer.position.x + previousContainer.width + marginX :
              !config.insertInto ? sectionCaption.x + sectionCaption.width + marginX : 0;

          // Configurações adicionais do ícone e do texto
          for( let element of [ componentIcons[i], componentTexts[i] ] ) {
            // Nomeação
            element.name = componentNames[i];

            // Interatividade
            element.interactive = true;

            // Definição do nome de textos suspensos
            element.hoverTextName = `${ frame.name }-toggleableContent-hover-text`;

            // Definição do tamanho da fonte de textos suspensos
            element.hoverTextFontSize = -11;

            // Adição de evento para exibição de texto suspenso
            element.addListener( 'mouseover', m.app.showHoverText );
          }
        }

        // Armazena na seção informações de seus componentes
        [ sectionContainer.caption, sectionContainer.names ] = [ sectionCaption, componentNames ],
        [ sectionContainer.containers, sectionContainer.icons, sectionContainer.texts ] = [ componentContainers, componentIcons, componentTexts ];

        // Se aplicável, ajusta posicionamento de componente inserido após montagem da seção
        if( config.insertInto ) {
          let [ section, position ] = [ config.insertInto.section, config.insertInto.position ],
              previousContainer = section.containers[ position - 1 ],
              nextContainer = section.containers[ position ];

          // Ajusta identidade do componente anterior caso ele também tenha sido adicionado após formação da seção
          if( previousContainer && previousContainer.parent != section ) previousContainer = previousContainer.parent;

          // Inserção do novo componente na seção
          section.addChildAt( sectionContainer, position + 1 );

          // Inserção das propriedades do novo componente nas propriedades da seção
          for( let property of [ 'names', 'containers', 'icons', 'texts' ] ) section[ property ].splice( position, 0, ...sectionContainer[ property ] );

          // Ajustes de posicionamento dos componentes da seção

          /// Posicionamento do novo componente
          sectionContainer.position.x =
            previousContainer ? previousContainer.x + previousContainer.width + marginX :
            !isFieldFrame ? section.caption.x + section.caption.width + marginX : 0;

          /// Posicionamento dos componentes após o novo
          if( nextContainer ) {
            for( let i = section.containers.indexOf( nextContainer ), previousContainer = sectionContainer; i < section.containers.length; i++ ) {
              // Posiciona componente alvo
              section.containers[i].x = previousContainer.x + previousContainer.width + marginX;

              // Atualiza componente anterior ao próximo a ser o alvo
              previousContainer = section.containers[i];
            }
          }
        }

        // Retorna contedor da seção
        return sectionContainer;
      }

      /// Monta seção de efetividade da carta
      function buildEffectivitySection() {
        // Identificadores
        var effectivitySection = buildMultiComponentSection( {
              caption: m.languages.keywords.getStat( 'effectivity' ) + ':',
              components: {},
              iconsKey: '',
              textsCallback: () => ''
            } ),
            [ cardFighting, cardEffectivity ] = [ sourceCard.content.stats.combativeness.fighting, sourceCard.content.stats.effectivity ],
            configIterator = configEffectivitySection();

        // Iniciação do iterador
        configIterator.next();

        // Para manobras e armas
        maneuverComponents: {
          // Itera por efetividade da carta
          for( let rank of [ 'primary', 'secondary' ] ) {
            let source = cardEffectivity.maneuvers[ rank ].source;

            // Para caso manobras provenham da própria carta
            if( !source ) {
              // Captura todas as manobras da categoria alvo
              let maneuvers = Object.values( cardEffectivity.maneuvers[ rank ] ).flat();

              // Itera por manobras da categoria alvo
              for( let maneuver of maneuvers ) {
                // Filtra "esquivar"
                if( maneuver.name == 'dodge' ) continue;

                // Define componente para mostrar manobra
                let component = { [ maneuver.name ]: maneuver.name != 'rapture' ? cardFighting.weapons[ maneuver.name ].skill.toString() : '—' };

                // Monta componente
                buildMultiComponentSection( {
                  insertInto: { section: effectivitySection, position: effectivitySection.containers.length },
                  components: component,
                  iconsKey: 'maneuvers',
                  textsCallback: ( name ) => component[ name ]
                } );

                // Configura seção recém-criada
                configIterator.next( maneuver );
              }

              // Encerra iteração
              break;
            }

            // Filtra apetrechos
            if( source instanceof m.Implement ) continue;

            // Captura atuação da arma
            let sourceRole = source.content.typeset.role.name;

            // Define componente para mostrar habilidade com arma da categoria de manobra alvo
            let component = { [ sourceRole ]: cardFighting.weapons[ sourceRole ].skill.toString() };

            // Monta componente
            buildMultiComponentSection( {
              insertInto: { section: effectivitySection, position: effectivitySection.containers.length },
              components: component,
              iconsKey: 'weapons',
              textsCallback: ( name ) => component[ name ]
            } );

            // Configura seção recém-criada
            configIterator.next( source );
          }
        }

        // Para trajes
        garmentComponents: {
          for( let rank of [ 'primary', 'secondary' ] ) {
            let source = sourceCard.garments?.[ rank ].source;

            // Encerra iteração caso não exista traje na posição alvo
            if( !source ) break;

            // Define componente para mostrar traje alvo
            let component = { [ source.content.typeset.equipage ]: '' };

            // Monta componente
            buildMultiComponentSection( {
              insertInto: { section: effectivitySection, position: effectivitySection.containers.length },
              components: component,
              iconsKey: 'equipages',
              textsCallback: ( name ) => component[ name ]
            } );

            // Configura seção recém-criada
            configIterator.next( source );
          }
        }

        // Para apetrechos
        implementComponents: {
          // Captura apetrechos em uso
          let inUseImplements =
            Object.values( sourceCard.attachments ).flat().filter( attachment => attachment instanceof m.Implement && attachment.isInUse );

          // Itera por apetrechos em uso
          for( let implement of inUseImplements ) {
            let component = { implement: '' };

            // Monta componente
            buildMultiComponentSection( {
              insertInto: { section: effectivitySection, position: effectivitySection.containers.length },
              components: component,
              iconsKey: 'equipages',
              textsCallback: ( name ) => component[ name ]
            } );

            // Configura seção recém-criada
            configIterator.next( implement );
          }
        }

        // Adição da condutividade
        conductivityComponent: {
          // Identificadores
          let cardConductivity = cardEffectivity.conductivity;

          // Encerra bloco caso carta tenha condutividade nula
          if( !cardConductivity.current && !cardConductivity.natural.base ) break conductivityComponent;

          // Monta componente
          buildMultiComponentSection( {
            insertInto: { section: effectivitySection, position: effectivitySection.containers.length },
            components: { conductivity: cardConductivity.current },
            iconsKey: 'stats',
            textsCallback: ( name ) => cardEffectivity[ name ].current.toString()
          } );

          // Configura componente

          /// Identificadores
          let conductivityIndex = effectivitySection.names.indexOf( 'conductivity' ),
              conductivityIcon = effectivitySection.icons[ conductivityIndex ],
              conductivityText = effectivitySection.texts[ conductivityIndex ];

          /// Ajuste de cor do texto
          if( cardConductivity.current > cardConductivity.natural.base ) conductivityText.tint = m.data.colors.green

          else if( cardConductivity.current < cardConductivity.natural.base ) conductivityText.tint = m.data.colors.red;

          /// Textos suspensos

          //// Do ícone
          conductivityIcon.hoverText = m.languages.keywords.getStat( 'conductivity' );

          //// Do texto
          conductivityText.hoverText = cardConductivity.current == cardConductivity.natural.base ? '' : (
            `Fonte: ${ cardConductivity.source.content.designation.title }\n` +
            `Base: ${ cardConductivity.natural.base }`
          );
        }

        // Retorna seção de efetividade
        return effectivitySection;

        // Configurações pós-montagem
        function* configEffectivitySection() {
          for( let i = 0, target = yield; true; i++, target = yield ) {
            let icon = effectivitySection.icons[i],
                isEquipment = target instanceof m.Equipment;

            // Textos suspensos

            /// Do ícone alvo
            icon.hoverText = isEquipment ? target.content.designation.title : buildManeuverHoverText( target );

            // Eventos

            /// Exibição do equipamento apontado pelo ícone, se aplicável
            if( isEquipment ) icon.addListener( 'click', frame.content.init.bind( frame.content, target ) );
          }

          // Monta texto suspenso com informações sobre manobra alvo
          function buildManeuverHoverText( target ) {
            // Identificadores
            var hoverText = '';

            // Adiciona nome da manobra ao texto suspenso
            hoverText += m.languages.keywords.getManeuver( target.name ) + ':';

            // Adiciona modificador ao texto suspenso, se existente
            if( target.staticModifier ) hoverText += `\n  Modificador estático: ${ target.staticModifier }`;

            // Adiciona danos ao texto suspenso
            for( let damageType in target.damage )
              hoverText += `\n  Dano de ${ m.languages.keywords.getDamage( damageType ) }: ${ target.damage[ damageType ] }`;

            // Adiciona recuperação ao texto suspenso, se existente
            if( target.recovery ) hoverText += `\n  Recuperação: ${ target.recovery }`;

            // Adiciona alcance ao texto suspenso
            hoverText += `\n  Alcance: ${ target.range }`;

            // Retorna texto suspenso
            return hoverText;
          }
        }
      }

      /// Monta seção de resistências da carta
      function buildResistancesSection() {
        // Identificadores
        var resistancesSection,
            cardResistances = sourceCard.content.stats.effectivity.resistances,
            resistancesArray = cardResistances.sources.concat( [ { source: null, value: cardResistances.natural.base } ] );

        // Encerra função caso o valor de todas as resistências para renderização seja 0
        if( [ cardResistances.current, cardResistances.natural.base ].every( origin => Object.values( origin ).every( resistance => !resistance ) ) )
          return new PIXI.Container();

        // Montagem da seção renderizável
        resistancesSection = buildMultiComponentSection( {
          caption: m.languages.keywords.getStat( 'resistances', { plural: true } ) + ':',
          components: cardResistances.current,
          componentsFilter: ( name ) => cardResistances.current[ name ] || cardResistances.natural.base[ name ],
          iconsKey: 'damages',
          textsCallback: ( name ) => cardResistances.current[ name ] != Infinity ? cardResistances.current[ name ].toString() : '∞'
        } );

        // Configurações pós-montagem
        for( let i = 0; i < resistancesSection.names.length; i++ ) {
          let name = resistancesSection.names[i],
              icon = resistancesSection.icons[i],
              text = resistancesSection.texts[i],
              [ currentValue, baseValue ] = [ cardResistances.current[ name ], cardResistances.natural.base[ name ] ];

          // Ajuste de cor do texto
          if( currentValue > baseValue ) text.tint = m.data.colors.green

          else if( currentValue < baseValue ) text.tint = m.data.colors.red;

          // Textos suspensos

          /// Do ícone alvo
          icon.hoverText = 'Contra ' + m.languages.keywords.getDamage( name );

          /// Do texto alvo
          text.hoverText = ( function () {
            // Não exibe texto suspenso caso valor atual e base sejam iguais
            if( currentValue == baseValue ) return '';

            // Cria texto suspenso a partir das fontes de resistência
            return resistancesArray.reduce( function ( accumulator, current ) {
              // Filtra valores nulos
              if( !current.value[ name ] ) return accumulator += '';

              // Trata valores infinitos
              if( current.value[ name ] == Infinity ) current.value[ name ] = '∞';

              // Monta texto inicial para valor alvo
              accumulator += `\n${ current.value[ name ] } de ${ current.source?.content.designation.title ?? 'Base' }`;

              // Caso fonte da resistência seja um traje, inclui valor de sua cobertura
              if( current.source instanceof m.Garment ) accumulator += ` (Cobertura: ${ current.source.content.stats.effectivity.current.coverage })`;

              // Retorna texto atual
              return accumulator;
            }, '' ).trimStart();
          } )();
        }

        // Retorna seção de resistências
        return resistancesSection;
      }

      /// Monta seção de vinculados da carta
      function buildAttachmentsSection() {
        // Identificadores
        var attachmentsSection,
            equipmentAttachments = { weapon: 0, garment: 0, implement: 0 },
            magicAttachments = { magic: 0 },
            attachmentsArray = Object.values( sourceCard.attachments ).flat().filter( attachment => attachment instanceof m.Card );

        // Itera por vinculados da carta
        for( let attachment of attachmentsArray ) {
          // Incrementa contagem de equipamentos vinculados
          if( attachment instanceof m.Equipment ) equipmentAttachments[ attachment.content.typeset.equipage ]++;

          // Incrementa contagem de magias vinculadas
          else if( attachment instanceof m.Magic ) magicAttachments.magic++;
        }

        // Montagem da seção renderizável
        attachmentsSection = buildMultiComponentSection( {
          caption: m.languages.keywords.getMisc( 'attachments', { plural: true } ) + ':',
          components: equipmentAttachments,
          componentsFilter: ( name ) => sourceCard.maxAttachments[ name ],
          iconsKey: 'equipages',
          textsCallback: ( name ) => equipmentAttachments[ name ].toString() + '/' + sourceCard.maxAttachments[ name ].toString()
        } );

        // Configurações pós-montagem
        for( let i = 0; i < attachmentsSection.names.length; i++ ) {
          let name = attachmentsSection.names[i],
              icon = attachmentsSection.icons[i],
              text = attachmentsSection.texts[i];

          // Textos suspensos

          /// Do ícone alvo
          icon.hoverText = m.languages.keywords.getEquipage( name, { plural: true } );

          /// Do texto alvo
          text.hoverText = attachmentsArray.filter( attachment => attachment.content.typeset.equipage == name ).reduce( function ( accumulator, current ) {
            // Captura vinculados de alvo
            let attachmentsArray = Object.values( current.attachments ).flat().filter( attachment => attachment instanceof m.Card );

            // Inicia linha de texto suspenso com título de alvo
            accumulator += current.content.designation.title;

            // Adiciona descritor de obra-prima, se aplicável
            if( current.content.typeset.grade == 'masterpiece' ) accumulator += ` ${ m.languages.keywords.getEquipmentGrade( 'masterpiece' ) }`;

            // Inclui adendo sobre origem de alvo
            accumulator += current.isEmbedded ? ` (Embutido` : ` (Em ${ current.slot.name.slice( current.slot.name.indexOf( '-' ) + 1 ) }`;

            // Inclui vinculados de alvo, se existentes
            if( attachmentsArray.length ) {
              // Inicia frase sobre vinculados
              accumulator += '; com ';

              // Acrescenta nome de vinculados
              accumulator += attachmentsArray.map( attachment => attachment.content.designation.title.toLowerCase() +
                ( attachment.isEmbedded ? ' embutido' : ` em ${ attachment.slot.name.slice( attachment.slot.name.indexOf( '-' ) + 1 ) }` )
              ).join( ', ' );
            }

            // Encerra adendo e linha atual
            return accumulator += ')\n';
          }, '' ).trimEnd();
        }

        // Adição das magias, se aplicável
        if( sourceCard.maxAttachments.magic ) {
          // Montagem da seção renderizável
          buildMultiComponentSection( {
            insertInto: { section: attachmentsSection, position: attachmentsSection.containers.length },
            components: magicAttachments,
            iconsKey: 'primitiveTypes',
            textsCallback: ( name ) => magicAttachments[ name ].toString() + '/' + sourceCard.maxAttachments[ name ].toString()
          } );

          // Captura do índice das magias
          let magicIndex = attachmentsSection.names.indexOf( 'magic' );

          // Textos suspensos

          /// Do ícone
          attachmentsSection.icons[ magicIndex ].hoverText = m.languages.keywords.getPrimitiveType( 'magic', { plural: true } );

          /// Do texto
          attachmentsSection.texts[ magicIndex ].hoverText = attachmentsArray.filter( attachment => attachment instanceof m.Magic ).reduce(
            function ( accumulator, current ) {
              // Captura vinculados de alvo
              let attachmentsArray = Object.values( current.attachments ).flat().filter( attachment => attachment instanceof m.Card );

              // Inicia linha de texto suspenso com título de alvo
              accumulator += current.content.designation.title;

              // Inclui adendo sobre origem de alvo
              accumulator += ` (Em ${ current.slot.name.slice( current.slot.name.indexOf( '-' ) + 1 ) }`;

              // Inclui vinculados de alvo, se existentes
              if( attachmentsArray.length ) {
                // Inicia frase sobre vinculados
                accumulator += '; com ';

                // Acrescenta nome de vinculados
                accumulator += attachmentsArray.map( attachment => attachment.content.designation.title.toLowerCase() +
                  ` em ${ attachment.slot.name.slice( attachment.slot.name.indexOf( '-' ) + 1 ) }`
                ).join( ', ' );
              }

              // Encerra adendo e linha atual
              return accumulator += ')\n';
            },
          '' ).trimEnd();
        }

        // Retorna seção de vinculados
        return attachmentsSection;
      }

      /// Monta seção de um bloco de texto
      function buildTextBlock( textSource ) {
        // Identificadores
        var textContainer = new PIXI.Container(),
            textStyle = {
              fontName: m.assets.fonts.sourceSansPro.default.name,
              fontSize: isFieldFrame ? -15 : -16,
              maxWidth: frame.width - ( displayCard.body.front.getBounds().width + 30 )
            },
            bitmapText = new PIXI.BitmapText( textSource, textStyle );

        // Inserção do texto em seu contedor
        textContainer.addChild( bitmapText );

        // Retorna contedor do bloco de texto
        return textContainer;
      }

      /// Define posicionamento das seções posteriores em componentes com mais de uma seção por fileira
      function setLatterSectionsPosition( rows ) {
        // Define margem horizontal
        var marginX = isFieldFrame ? 20 : -60;

        // Define posicionamento das seções posteriores
        rows.map( row => row.children[1] ).forEach( ( section ) => section.x = frame.width - displayCard.info.x - displayCard.x - section.width - marginX );
      }

      /// Posiciona componentes do corpo da área de informações
      function positionBodyComponents( bodyComponents = displayCard.info.bodyComponents ) {
        // Validação
        if( m.app.isInDevelopment ) m.oAssert( bodyComponents.every( component => displayCard.info.bodyComponents.includes( component ) ) );

        // Iteração por componentes
        for( let component of bodyComponents ) {
          // Identificadores
          let marginY = 14,
              rows = Object.values( component.rows ?? component.sections ).flat().filter( row => row.children.length );

          // Posicionamento
          component.y = displayCard.info.cardHeading.y + displayCard.info.cardHeading.height + marginY;

          // Itera por seções do componente alvo
          for( let i = 0; i < rows.length; i++ ) {
            // Captura última seção
            let previousRow = rows[ i - 1 ];

            // Posiciona seção atual
            rows[i].position.y = previousRow ? previousRow.position.y + previousRow.height + marginY : 0;
          }
        }
      }
    }

    /// Atualiza conteúdo de carta na moldura
    content.updateCard = function ( eventData ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( this.type == 'card' );

      // Identificadores
      var sourceCard = this.container.source,
          [ sourceTypeset, sourceStats ] = [ sourceCard.content.typeset, sourceCard.content.stats ],
          cardInfo = this.container.info,
          [ cardData, cardStats ] = [ cardInfo.cardData, cardInfo.cardStats ],
          { eventTarget, eventCategory, eventType } = eventData;

      // Para atributos
      if( eventType in ( sourceStats?.attributes?.current ?? {} ) ) {
        // Identificadores
        let [ targetAttribute, targetComponent ] = [ eventType, sourceCard.isToken ? cardData : cardStats ],
            attributeText = targetComponent.sections.attributes.texts.find( text => text.name == targetAttribute ),
            [ currentValue, baseValue ] = [ sourceStats.attributes.current[ targetAttribute ], sourceStats.attributes.base[ targetAttribute ] ];

        // Atualiza valor do texto
        attributeText.text = currentValue != Infinity ? currentValue.toString() : '∞';

        // Atualiza cor do texto
        attributeText.tint =
          currentValue > baseValue ? m.data.colors.green :
          currentValue < baseValue ? m.data.colors.red :
          m.data.colors.white;

        // Atualiza texto suspenso do texto
        attributeText.hoverText = ( function () {
          // Para caso valor atual e base sejam iguais
          if( currentValue == baseValue ) return '';

          // Para caso valor base seja infinito
          if( baseValue == Infinity ) return 'Base: ∞';

          // Para os demais casos
          return 'Base: ' + baseValue.toString();
        } )();
      }

      // Para mana
      else if( eventType.startsWith( 'mana-' ) ) {
        // Identificadores
        let cardChanneling = sourceStats.combativeness.channeling;

        // Itera por textos de canalização
        cardStats.sections.channeling.texts.forEach(
          // Atualiza textos suspensos
          text => text.hoverText =
            /// Mana da senda atual
            `Mana da senda: ${ cardChanneling.mana.current[ text.name ] }` +

            /// Mana da senda base
            ( cardChanneling.mana.current[ text.name ] == cardChanneling.mana.base[ text.name ] ? '' : ` (Base: ${cardChanneling.mana.base[ text.name ]})` ) +

            /// Mana total atual
            `\nMana total: ${ cardChanneling.mana.current.total }` +

            /// Mana total base
            ( cardChanneling.mana.current.total == cardChanneling.mana.base.total ? '' : ` (Base: ${ cardChanneling.mana.base.total })` )
        );
      }

      // Para potência
      else if( eventType == 'potency' && cardData.sections.potency ) {
        // Identificadores
        let potencyText = cardData.sections.potency.text;

        // Atualiza valor do texto
        potencyText.text = sourceStats.current.potency.toString();

        // Atualiza cor do texto
        potencyText.tint =
          sourceStats.current.potency > sourceStats.base.potency ? m.data.colors.green :
          sourceStats.current.potency < sourceStats.base.potency ? m.data.colors.red :
          m.data.colors.white;

        // Atualiza texto suspenso do texto
        potencyText.hoverText = ( function () {
          // Identificadores
          var hoverText = '',
              [ currentPotency, basePotency ] = [ sourceStats.current.potency, sourceStats.base.potency ];

          // Exibição do custo de persistência, se aplicável
          if( sourceTypeset.duration == 'persistent' ) hoverText += 'Custo de persistência: ' + (
            sourceCard.isDynamicPersistence && !sourceStats.current.manaCost.toPersist ? 'Dinâmico' : sourceStats.current.manaCost.toPersist.toString()
          );

          // Encerra função caso potência atual seja igual à base
          if( currentPotency == basePotency ) return hoverText;

          // Adiciona a texto suspenso potência base
          hoverText = `Base: ${ basePotency }\n` + hoverText;

          // Retorna texto suspenso
          return hoverText;
        } )().trimEnd();
      }

      // Para manobras
      else if( eventType == 'maneuver' ) {
        // Remonta seção de efetividade
        this.buildCard( sourceCard, true, sourceCard.isToken ? cardData.sections.effectivity : cardStats.sections.effectivity );

        // Atualiza mãos disponíveis, se aplicável
        if( sourceCard.hands ) cardData.sections.hands.text.text = sourceCard.hands.available.toString();
      }

      // Para resistências
      else if( eventType == 'resistance' && eventData.resistance == 'any' ) {
        // Remonta seção de resistências, se aplicável
        if( sourceCard instanceof m.Being )
          this.buildCard( sourceCard, true, sourceCard.isToken ? cardData.sections.resistances : cardStats.sections.resistances );
      }

      // Para equipamentos vinculados
      else if( eventType.startsWith( 'equipment-' ) ) {
        // Atualiza contagem de peso, se aplicável
        if( sourceCard.weightScore ) {
          // Identificadores
          let weightScoreSection = cardData.sections.weightScore;

          // Atualiza valor do texto
          weightScoreSection.text.text = sourceCard.weightScore.current.toString();

          // Atualiza texto suspenso
          weightScoreSection.text.hoverText = Object.values( sourceCard.attachments ).flat().reduce( function( accumulator, current ) {
            // Validação
            if( !( current instanceof m.Equipment ) ) return accumulator += '';

            // Identificadores
            var weightModifier = m.Equipment.getWeightScoreModifier( current );

            // Retorna pontuação de peso do equipamento
            return accumulator += weightModifier ? `${ weightModifier } de ${ current.content.designation.title }\n`: '';
          }, '' );

          // Atualiza cor do texto
          weightScoreSection.text.tint = weightScoreSection.text.text >= sourceCard.weightScore.max ? m.data.colors.red : m.data.colors.white;
        }
      }

      // Para vinculantes
      else if( eventType.startsWith( 'attacher-' ) ) {
        // Captura seção sobre alvo, se existente
        let targetSection = cardData.sections.target;

        // Apenas executa operação caso exista uma seção sobre alvo
        if( !targetSection ) return this;

        // Atualiza texto suspenso da seção sobre alvo
        targetSection.text.hoverText = ( function () {
          // Para caso carta de referência seja um equipamento
          if( sourceCard instanceof m.Equipment ) {
            //  Identificadores
            let sourceAttacher = sourceCard.attacher,
                sourceOwner = ( function () {
                  // Identificadores
                  let sourceOwner = sourceAttacher;

                  // Busca ente a que pertence o equipamento
                  while( sourceOwner && !( sourceOwner instanceof m.Being ) ) sourceOwner = sourceOwner.attacher;

                  // Retorna dono
                  return sourceOwner;
            } )();

            // Retorna texto suspenso atualizado
            return !sourceCard.isToAttach ? 'Invinculável' : !sourceAttacher ? 'Vinculável' : sourceAttacher == sourceOwner ?
              `Pertencido por ${ sourceOwner.content.designation.title } em ${ sourceOwner.slot.name }` : (
                `Pertencido por ${ sourceOwner.content.designation.title } em ${ sourceOwner.slot.name }\n` +
                `Vinculado a ${ sourceAttacher.content.designation.title } em ${ sourceAttacher.slot?.name ?? sourceOwner.slot.name }`
              );
          }

          // Para caso carta alvo seja uma magia
          else if( sourceCard instanceof m.Magic ) {
            // Retorna texto suspenso atualizado
            return ( (
              sourceCard.channeler ? `Pertencido por ${ sourceCard.channeler.content.designation.title } em ${ sourceCard.channeler.slot.name }` : ''
            ) + (
              sourceCard.attacher ?
                `\nVinculado a ${ sourceCard.attacher.content.designation.title } em ${ sourceCard.attacher.slot?.name ?? sourceCard.attacher.summoner.slot.name }` :
              sourceCard.isToAttach ? '\nVinculável' : '\nInvinculável'
            ) ).trimStart();
          }
        } )();
      }

      // Para vinculados
      else if( eventType.startsWith( 'attachment-' ) ) {
        // Remonta seção de vinculados
        this.buildCard( sourceCard, true, cardData.sections.attachments );
      }

      // Para eventos de uso de trajes ou apetrechos
      else if( eventCategory == 'card-use' && [ m.Garment, m.Implement ].some( constructor => eventData.useTarget instanceof constructor ) ) {
        // Remonta seção de efetividade, se aplicável
        if( sourceCard instanceof m.Being )
          this.buildCard( sourceCard, true, sourceCard.isToken ? cardData.sections.effectivity : cardStats.sections.effectivity );
      }

      // Retorna conteúdo da moldura
      return this;
    }

    /// Monta conteúdo do baralho a ser exibido
    content.buildDeck = function ( sourceDeck, isUpdate = false ) {
      // Validação
      if( m.app.isInDevelopment )
        m.oAssert( sourceDeck instanceof m.MainDeck || ( isUpdate && [ this.container.source, this.container.source.sideDeck ].includes( sourceDeck ) ) );

      // Identificadores
      var displayDeck = this.container ??= frame.addChild( new PIXI.Container() ),
          deckComponents = displayDeck.components ??= {},
          componentsArray = [ 'mainDeck' ],
          currentScreen = m.GameScreen.current,
          isFieldFrame = frame.type == 'fieldFrame';

      // Para caso seja uma atualização
      if( isUpdate ) {
        // Identificadores
        let deckComponent = sourceDeck.type == 'main-deck' ? deckComponents.mainDeck : deckComponents.sideDeck,
            validationComponent = deckComponents.validation;

        // Atualização de lista de cartas do baralho alvo

        /// Remoção da antiga
        deckComponent.removeChild( deckComponent.sections.body ).destroy( { children: true } );

        /// Inclusão da nova
        deckComponent.sections.body = deckComponent.addChild( buildDecksCardList( sourceDeck ) );

        // Atualização do componente de validação, se existente
        if( validationComponent ) {
          // Remoção da antiga
          validationComponent.removeChild( validationComponent.sections.body ).destroy( { children: true } );

          // Inclusão da nova
          validationComponent.sections.body = validationComponent.addChild( buildValidationBody() );
        }

        // Retorna conteúdo da moldura
        return this;
      }

      // Captura baralho de referência
      displayDeck.source = sourceDeck;

      // Definição do tipo de conteúdo
      this.type = 'deck';

      // Se baralho principal tiver um coadjuvante com moedas e – salvo a tela de montagem de baralhos – com cartas, adiciona componente de baralho coadjuvante ao arranjo de componentes
      if( sourceDeck.sideDeck?.coins.max && ( currentScreen instanceof m.DeckBuildingScreen || sourceDeck.sideDeck.cards.length ) )
        componentsArray.push( 'sideDeck' );

      // Se na tela de montagem de baralhos, adiciona componente de validação ao arranjo de componentes
      if( currentScreen instanceof m.DeckBuildingScreen ) componentsArray.push( 'validation' );

      // Configuração dos componentes da moldura
      for( let componentName of componentsArray ) {
        // Cria e inseri componente alvo
        let targetComponent = displayDeck.components[ componentName ] = displayDeck.addChild( new PIXI.Container() );

        // Nomeia componente alvo
        targetComponent.name = componentName;

        // Define visibilidade padrão do componente alvo
        targetComponent.visible = false;

        // Cria objeto de seções do componente
        targetComponent.sections = {};
      }

      // Define como visível componente sobre baralho principal
      deckComponents.mainDeck.visible = true;

      // Elaboração do conteúdo da moldura

      /// Do baralho principal
      buildMainDeck: {
        // Identificadores
        let mainDeck = deckComponents.mainDeck;

        // Cabeçalho
        mainDeck.sections.heading = mainDeck.addChild( buildDecksHeading( sourceDeck ) );

        // Corpo
        mainDeck.sections.body = mainDeck.addChild( buildDecksCardList( sourceDeck ) );
      }

      /// Do baralho coadjuvante
      if( deckComponents.sideDeck ) {
        // Identificadores
        let sideDeck = deckComponents.sideDeck;

        // Cabeçalho
        sideDeck.sections.heading = sideDeck.addChild( buildDecksHeading( sourceDeck.sideDeck ) );

        // Corpo
        sideDeck.sections.body = sideDeck.addChild( buildDecksCardList( sourceDeck.sideDeck ) );
      }

      /// Da validação
      if( deckComponents.validation ) {
        // Identificadores
        let validation = deckComponents.validation;

        // Cabeçalho
        validation.sections.heading = validation.addChild( ( function() {
          // Identificadores
          var headingContainer = new PIXI.Container(),
              sectionCaption = headingContainer.caption = headingContainer.addChild( new PIXI.BitmapText(
                m.languages.keywords.getFrameComponent( 'validation' ), { fontName: m.assets.fonts.sourceSansPro.large.name, fontSize: -22 }
              ) );

          // Posicionamento do contedor do título
          sectionCaption.position.set( frame.width * .5 - sectionCaption.width * .5, 6 );

          // Retorna cabeçalho
          return headingContainer;
        } )() );

        // Corpo
        validation.sections.body = validation.addChild( buildValidationBody() );
      }

      /// Do menu de componentes
      displayDeck.componentsMenu = displayDeck.addChild( this.buildComponentsMenu( Object.values( deckComponents ) ) );

      // Posicionamento do menu de componentes
      displayDeck.componentsMenu.position.set( frame.width - displayDeck.componentsMenu.width - frame.width * .015, 11.5 );

      // Retorna conteúdo da moldura
      return this;

      // Funções

      /// Monta cabeçalho de baralhos
      function buildDecksHeading( targetDeck ) {
        // Identificadores
        var headingContainer = new PIXI.Container(),
            marginY = 6,
            [ deckMinCards, deckMaxCards ] = [ targetDeck.constructor.minCards, targetDeck.constructor.maxCards ];

        // Montagem do título
        buildCaption: {
          // Geração da seção do título
          let sectionCaption = headingContainer.caption = headingContainer.addChild( new PIXI.Container() );

          // Geração do título
          sectionCaption.main = sectionCaption.addChild( new PIXI.BitmapText(
            m.languages.keywords.getDeck( targetDeck.type ), { fontName: m.assets.fonts.sourceSansPro.large.name, fontSize: -22 }
          ) );

          // Para caso se esteja na tela de montagem de baralhos
          if( currentScreen instanceof m.DeckBuildingScreen ) {
            // Geração do subtítulo
            sectionCaption.sub = sectionCaption.addChild( new PIXI.BitmapText(
              deckMinCards ? `escolhe entre ${ deckMinCards } e ${ deckMaxCards } cartas` : `escolhe até ${ deckMaxCards } cartas`,
              { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -16 }
            ) );

            // Posicionamento horizontal dos títulos
            for( let type of [ 'main', 'sub' ] ) sectionCaption[ type ].x = sectionCaption.width * .5 - sectionCaption[ type ].width * .5;

            // Posicionamento vertical do subtítulo
            sectionCaption.sub.y = sectionCaption.main.y + sectionCaption.main.height;
          }

          // Posicionamento do contedor título
          sectionCaption.position.set( frame.width * .5 - sectionCaption.width * .5, marginY );
        }

        // Montagem do indicador de moedas
        buildCoinsDisplayer: {
          // Geração e inserção
          let deckCoins = targetDeck.coins,
              coinsContainer = headingContainer.coins = headingContainer.addChild( new PIXI.Container() ),
              coinsIcon = coinsContainer.icon = coinsContainer.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.coin ] ) ),
              textStyle = { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -19 },
              coinsText = coinsContainer.bitmap = coinsContainer.addChild( new PIXI.BitmapText( String( deckCoins.max - deckCoins.spent ), textStyle ) );

          // Destaca cor do texto sobre moedas disponíveis caso seu valor seja negativo
          if( coinsText.text < 0 ) coinsText.tint = m.data.colors.red;

          // Redimensionamento do ícone
          coinsIcon.oScaleByGreaterSize( 21 );

          // Posicionamentos

          /// Do ícone
          coinsIcon.position.set( coinsText.x + coinsText.width + 2, coinsText.height * .5 - coinsIcon.height * .5 );

          /// Do contedor
          coinsContainer.position.set( frame.width * .015, marginY );

          // Textos suspensos

          /// Do ícone
          coinsIcon.hoverText = 'Moedas disponíveis';

          /// Do texto
          coinsText.hoverText = `Moedas totais: ${ deckCoins.max }\n` + `Moedas gastas: ${ deckCoins.spent }`;

          // Itera por componentes do indicador de moedas
          for( let component of [ 'bitmap', 'icon' ] ) {
            // Torna componente interativo
            coinsContainer[ component ].interactive = true;

            // Nomeia texto suspenso do componente
            coinsContainer[ component ].hoverTextName = `${ frame.name }-toggleableContent-hover-text`;

            // Adiciona evento para exibição do texto suspenso
            coinsContainer[ component ].addListener( 'mouseover', m.app.showHoverText );
          }
        }

        // Retorna componente do cabeçalho
        return headingContainer;
      }

      /// Monta lista de cartas de baralhos
      function buildDecksCardList( targetDeck ) {
        // Identificadores
        var cardsList = new PIXI.Container(),
            isMainDeck = targetDeck.type == 'main-deck',
            targetComponent = isMainDeck ? deckComponents.mainDeck : deckComponents.sideDeck,
            componentHeading = targetComponent.sections.heading,
            deckMaxCards = targetDeck.constructor.maxCards,
            columnsAmount = ( function () {
              switch( isMainDeck ) {
                case true:
                  return isFieldFrame ? 3 : 6;
                case false:
                  return isFieldFrame ? 3 : 5;
              }
            } )(),
            [ entryWidth, entryHeight ] = [ 170, 22 ],
            [ entryMarginX, entryMarginY ] = [ 25, isMainDeck && isFieldFrame ? 4 : 12 ],
            cardsListWidth = ( entryWidth + entryMarginX ) * columnsAmount - entryMarginX;

        // Monta lista de cartas
        for( let i = 1, row = 0; i <= deckMaxCards; i++ ) {
          // Identificadores
          let targetCard = targetDeck.cards[ i - 1 ],
              listEntry = cardsList.addChild( new PIXI.Container() ),
              textStyle = { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -16 },
              entryIndex = listEntry.index = listEntry.addChild( new PIXI.BitmapText( i + '. ', textStyle ) ),
              entryTitle = listEntry.title = targetCard ? listEntry.addChild( new PIXI.BitmapText( targetCard.content.designation.title, textStyle ) ) : null;

          // Posicionamentos

          /// Do nome da carta, se aplicável
          if( entryTitle ) entryTitle.x = entryIndex.x + entryIndex.width;

          /// Da entrada
          listEntry.position.set(
            ( ( i - 1 ) % columnsAmount ) * ( entryWidth + entryMarginX ), row * ( entryHeight + entryMarginY )
          );

          // Atualiza fileira da lista
          if( i % columnsAmount == 0 ) row++;

          // Caso não haja uma carta na entrada alvo, avança para próxima iteração
          if( !entryTitle ) continue;

          // Configurações do nome da carta

          /// Captura da referência
          entryTitle.source = targetCard;

          /// Interatividade
          entryTitle.buttonMode = entryTitle.interactive = true;

          /// Mudança de cor, ao pairar cursor sobre si
          entryTitle.addListener( 'mouseover', () => entryTitle.tint = m.data.colors.fadedRed );

          /// Retorno a cor original, à saída do cursor de si
          entryTitle.addListener( 'mouseout', () => entryTitle.tint = m.data.colors.white );

          /// Mostra em uma moldura carta vinculada ao nome
          entryTitle.addListener( 'click', GameFrame.showCard, targetCard );
        }

        // Posiciona lista de cartas
        cardsList.position.set(
          frame.width * .5 - cardsListWidth * .5,
          isMainDeck && isFieldFrame ? componentHeading.y + componentHeading.height + 9 : frame.height * .5 - cardsList.height * .5
        );

        // Retorna lista de cartas
        return cardsList;
      }

      /// Monta corpo da validação
      function buildValidationBody() {
        // Identificadores
        var componentHeading = deckComponents.validation.sections.heading,
            validation = sourceDeck.validate(),
            { invalidData } = validation,
            sideDeck = sourceDeck.type == 'side-deck' ? sourceDeck : sourceDeck.sideDeck,
            bodyContainer = new PIXI.Container(),
            textStyle = {
              fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -16, maxWidth: frame.width - frame.width * .015 * 2,
              tint: validation.isValid ? m.data.colors.lightGreen : m.data.colors.lightRed
            };

        // Geração dos textos de validação

        /// Para conjunto de baralhos válido
        if( validation.isValid )
          bodyContainer.addChild( new PIXI.BitmapText( ( sideDeck?.cards.length ? 'Conjunto de baralhos' : 'Baralho' ) + ' válido.', textStyle ) )

        /// Para conjunto de baralhos inválido
        else {
          // Para invalidação na quantidade mínima de cartas
          if( !validation.minDeckCards ) {
            // Identificadores
            let validationText = 'Falta incluir ao menos ',
                invalidEntries = Object.entries( invalidData.minDeckCards );

            // Itera por entradas inválidas
            for( let entry of invalidEntries ) {
              // Identificadores
              let [ deckType, amount ] = [ entry[ 0 ], entry[ 1 ] ];

              // Ajusta texto de validação
              validationText += `${ amount } ${ amount == 1 ? 'carta' : 'cartas' } no ${ m.languages.keywords.getDeck( deckType ).toLowerCase() } e `;
            }

            // Remoção da conjunção final
            validationText = validationText.replace( / e $/, '.' );

            // Geração do texto de validação
            bodyContainer.addChild( new PIXI.BitmapText( validationText, textStyle ) );
          }

          // Para invalidação na quantidade máxima de cartas
          if( !validation.maxDeckCards ) {
            // Identificadores
            let validationText = 'Há ',
                invalidEntries = Object.entries( invalidData.maxDeckCards );

            // Itera por entradas inválidas
            for( let entry of invalidEntries ) {
              // Identificadores
              let [ deckType, amount ] = [ entry[ 0 ], entry[ 1 ] ];

              // Ajusta texto de validação
              validationText +=
                `${ amount } ${ amount == 1 ? 'carta excedente' : 'cartas excedentes' } no ${ m.languages.keywords.getDeck( deckType ).toLowerCase() } e `;
            }

            // Remoção da conjunção final
            validationText = validationText.replace( / e $/, '.' );

            // Geração do texto de validação
            bodyContainer.addChild( new PIXI.BitmapText( validationText, textStyle ) );
          }

          // Para invalidação na quantidade máxima de moedas gastas
          if( !validation.maxCoinsSpent ) {
            // Identificadores
            let validationText = 'A quantidade de moedas gastas ',
                invalidKeys = Object.keys( invalidData.maxCoinsSpent );

            // Itera por entradas inválidas
            for( let key of invalidKeys ) {
              // Identificadores
              let deckType = key;

              // Ajusta texto de validação
              validationText += `no ${ m.languages.keywords.getDeck( deckType ).toLowerCase() } e `;
            }

            // Remoção da conjunção final
            validationText = validationText.replace( / e $/, ' é maior que a máxima permitida.' );

            // Geração do texto de validação
            bodyContainer.addChild( new PIXI.BitmapText( validationText, textStyle ) );
          }

          // Para invalidação na quantidade máxima de cartas iguais
          if( !validation.maxSameCards ) {
            // Geração do texto de validação
            bodyContainer.addChild( new PIXI.BitmapText( 'Uma ou mais cartas excederam seu limite de disponibilidade.', textStyle ) );
          }

          // Para invalidação na quantidade [mínima/máxima] de cartas comandadas
          for( let validationType of [ 'minCommandCards', 'maxCommandCards' ] ) {
            // Filtra tipos de validação válidos
            if( validation[ validationType ] ) continue;

            // Identificadores
            let validationText = validationType == 'minCommandCards' ? 'Falta incluir no baralho principal ao menos: ' : 'Falta remover: ',
                { race = {}, roleType = {}, experienceLevel = {}, grade = {}, constraints = [] } = invalidData[ validationType ],
                [ raceEntries, roleEntries, experienceEntries, gradeEntries ] = [
                  Object.entries( race ), Object.entries( roleType ), Object.entries( experienceLevel ), Object.entries( grade )
                ];

            // Itera por tipos primitivos inválidos
            for( let primitiveType of [ 'creature', 'equipment', 'magic' ] ) {
              // Identificadores
              let amount = invalidData[ validationType ][ primitiveType ];

              // Filtra tipos primitivos válidos
              if( !amount ) continue;

              // Ajusta texto de validação
              validationText += `${ amount } ${ m.languages.keywords.getPrimitiveType( primitiveType, { plural: amount != 1 } ).toLowerCase() }; `;
            }

            // Itera por entradas de raças inválidas
            for( let entry of raceEntries ) {
              // Identificadores
              let [ target, amount ] = [ entry[ 0 ], entry[ 1 ] ];

              // Ajusta texto de validação
              validationText += `${ amount } ${ m.languages.keywords.getRace( target, { plural: amount != 1 } ).toLowerCase() }; `;
            }

            // Itera por entradas de tipos de atuação inválidas
            for( let entry of roleEntries ) {
              // Identificadores
              let [ target, amount ] = [ entry[ 0 ], entry[ 1 ] ];

              // Ajusta texto de validação
              validationText += `${ amount } ${ m.languages.keywords.getRoleType( target, { person: true, plural: amount != 1 } ).toLowerCase() }; `;
            }

            // Itera por entradas de níveis de experiência inválidos
            for( let entry of experienceEntries ) {
              // Identificadores
              let [ target, amount ] = [ entry[ 0 ], entry[ 1 ] ];

              // Ajusta texto de validação
              validationText +=
                `${ amount } ${ amount == 1 ? 'criatura' : 'criaturas' } de ${ m.languages.keywords.getExperienceLevel( target ).toLowerCase() }; `;
            }

            // Itera por entradas de categorias de equipamento inválidas
            for( let entry of gradeEntries ) {
              // Identificadores
              let [ target, amount ] = [ entry[ 0 ], entry[ 1 ] ];

              // Ajusta texto de validação
              validationText += `${ amount } ${ m.languages.keywords.getEquipmentGrade( target, { plural: amount != 1 } ).toLowerCase() }; `;
            }

            // Itera por superescopos com restrições especiais inválidas
            for( let superScope of constraints ) {
              // Ajusta texto de validação
              validationText +=
                `cartas de ${ m.languages.keywords.getPrimitiveType( superScope, { plural: true } ).toLowerCase() } que transgridem restrições especiais; `;
            }

            // Remoção da pontuação final
            validationText = validationText.replace( /; $/, '.' );

            // Geração do texto de validação
            bodyContainer.addChild( new PIXI.BitmapText( validationText, textStyle ) );
          }
        }

        // Captura do resultado da validação
        bodyContainer.isValidDeck = validation.isValid;

        // Posicionamentos

        /// Dos textos de validação
        for( let i = 0, validationTexts = bodyContainer.children; i < validationTexts.length; i++ ) {
          // Identificadores
          let [ previousText, currentText ] = [ validationTexts[ i - 1 ], validationTexts[ i ] ];

          // Posicionamento vertical do texto alvo
          currentText.y = previousText ? previousText.y + previousText.height + 6 : 0;
        }

        /// Do contedor do corpo
        bodyContainer.position.set( frame.width * .015, componentHeading.y + componentHeading.height + 12 );


        // Retorna corpo da validação
        return bodyContainer;
      }
    }

    /// Atualiza conteúdo do baralho passado na moldura
    content.updateDeck = function ( targetDeck ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.type == 'deck' );
        m.oAssert( [ this.container.source, this.container.source.sideDeck ].includes( targetDeck ) );
      }

      // Identificadores
      var [ targetCards, targetCoins ] = [ targetDeck.cards, targetDeck.coins ],
          targetComponent = targetDeck.type == 'main-deck' ? this.container.components.mainDeck : this.container.components.sideDeck,
          coinsContainer = targetComponent.sections.heading.coins;

      // Atualiza contedor de moedas

      /// Texto sobre moedas disponíveis
      coinsContainer.bitmap.text = targetCoins.max - targetCoins.spent;

      /// Definição da cor do texto sobre moedas disponíveis
      coinsContainer.bitmap.tint = coinsContainer.bitmap.text < 0 ? m.data.colors.red : m.data.colors.white;

      /// Texto suspenso
      coinsContainer.bitmap.hoverText = `Moedas totais: ${ targetCoins.max }\n` + `Moedas gastas: ${ targetCoins.spent }`;

      /// Posicionamento horizontal do ícone
      coinsContainer.icon.x = coinsContainer.bitmap.x + coinsContainer.bitmap.width + 2;

      // Atualiza cartas na lista alvo
      this.buildDeck( targetDeck, true );
    }

    /// Monta menu de componentes da moldura
    content.buildComponentsMenu = function ( menuComponents ) {
      // Identificadores
      var componentsMenu = new PIXI.Container(),
          menuOptions = componentsMenu.options = {},
          previousOption = null,
          marginX = 8,
          visibleComponent = menuComponents.find( component => component.visible );

      // Itera por componentes do menu
      for( let component of menuComponents ) {
        // Define opção do menu, enquanto um ícone do componente alvo
        let option = menuOptions[ component.name ] = componentsMenu.addChild(
          new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.buttons[ component == visibleComponent ? 'roundRed' : 'roundGray' ] ] )
        );

        // Redimensiona opção alvo
        option.oScaleByGreaterSize( 12 );

        // Posiciona opção alvo
        option.x = previousOption ? previousOption.x + previousOption.width + marginX : 0;

        // Torna opção alvo interativa
        option.buttonMode = option.interactive = true;

        // Define texto suspenso da opção alvo
        option.hoverText = m.languages.keywords.getFrameComponent( component.name );

        // Define nome para o texto suspenso
        option.hoverTextName = `${ frame.name }-fixedContent-hover-text`;

        // Vincula componente a sua opção
        option.source = component;

        // Adição de eventos

        /// Para exibição do componente da opção
        option.addListener( 'click', frame.content.changeVisibleComponent.bind( frame.content, component ) );

        /// Para exibição de texto suspenso do ícone
        option.addListener( 'mouseover', m.app.showHoverText );

        // Atualiza última opção do menu
        previousOption = option;
      }

      // Retorna menu de componentes
      return componentsMenu;
    }

    /// Limpa conteúdo da moldura
    content.clear = function () {
      // Não executa função caso moldura não esteja exibindo um conteúdo
      if( !this.container ) return false;

      // Identificadores
      var targetContent = this.container,
          hoverText = m.GameScreen.current.children.find( child => child.name?.startsWith( frame.name + '-' ) && child.name?.endsWith( '-hover-text' ) );

      // Sinaliza início da saída de contedor
      m.events.frameChangeStart.containerOut.emit( frame, { targetContent: targetContent } );

      // Remove texto suspenso de moldura, caso exista
      if( hoverText ) m.app.removeHoverText( hoverText );

      // Para caso tipo de conteúdo seja uma carta
      if( this.type == 'card' ) {
        // Remove eventos de atualização de dados da carta
        for( let scopeName of [ 'cardContentEnd', 'attachabilityChangeEnd', 'cardUseEnd' ] )
          m.events[ scopeName ].any.remove( this.container.source, this.updateCard, { context: this } );
      }

      // Remove conteúdo da moldura, e o destrói
      frame.removeChild( this.container ).destroy( { children: true } );

      // Encerra relação entre conteúdo removido e moldura
      this.container = null;

      // Remove informação sobre tipo de conteúdo da moldura
      this.type = '';

      // Sinaliza fim da saída de contedor
      m.events.frameChangeEnd.containerOut.emit( frame, { targetContent: targetContent } );
    }

    /// Muda componente visível na moldura para o passado no argumento
    content.changeVisibleComponent = function ( newComponent ) {
      // Apenas executa função se em moldura existir um menu de componentes
      if( !this.container?.componentsMenu ) return false;

      // Identificadores
      var componentsMenuOptions = this.container.componentsMenu.options,
          formerComponent = Object.values( componentsMenuOptions ).find( option => option.source.visible )?.source;

      // Encerra função caso componente alvo seja igual ao já visível
      if( formerComponent == newComponent ) return false;

      // Encerra função caso componente alvo não exista no menu de componentes
      if( !Object.values( componentsMenuOptions ).some( option => option.source == newComponent ) ) return false;

      // Sinaliza início da mudança de componente
      m.events.frameChangeStart.component.emit( frame, { currentComponent: formerComponent, newComponent: newComponent } );

      // Oculta componente atualmente visível na moldura
      this.hideVisibleComponent();

      // No menu de componentes, troca ícone de botão do componente alvo
      componentsMenuOptions[ newComponent.name ].texture = PIXI.utils.TextureCache[ m.assets.images.icons.buttons.roundRed ];

      // Revela componente
      newComponent.visible = true;

      // Sinaliza fim da mudança de componente
      m.events.frameChangeEnd.component.emit( frame, { currentComponent: newComponent, formerComponent: formerComponent } );

      // Retorna componente visível
      return newComponent;
    }

    /// Oculta componente atualmente visível na moldura
    content.hideVisibleComponent = function () {
      // Apenas executa função se em moldura existir um menu de componentes
      if( !this.container?.componentsMenu ) return false;

      // Identificadores
      var componentsMenuOptions = this.container.componentsMenu.options,
          visibleComponent = Object.values( componentsMenuOptions ).find( option => option.source.visible )?.source,
          hoverText = m.GameScreen.current.children.find( child => child.name == `${ frame.name }-toggleableContent-hover-text` );

      // Encerra função caso não haja um componente visível
      if( !visibleComponent ) return false;

      // Remove texto suspenso de moldura, caso exista
      if( hoverText ) m.app.removeHoverText( hoverText );

      // Troca ícone de botão do componente no cabeçalho da área de informações
      componentsMenuOptions[ visibleComponent.name ].texture = PIXI.utils.TextureCache[ m.assets.images.icons.buttons.roundGray ];

      // Omite componente
      visibleComponent.visible = false;

      // Retorna componente omitido
      return visibleComponent;
    }

    /// Alterna conteúdo visível na moldura entre componente passado e seu primeiro
    content.toggleVisibleComponent = function ( component ) {
      // Apenas executa função se em moldura existir um menu de componentes
      if( !this.container?.componentsMenu ) return false;

      // Identificadores
      var componentsMenuOptions = this.container.componentsMenu.options,
          visibleComponent = Object.values( componentsMenuOptions ).find( option => option.source.visible )?.source,
          firstComponent = Object.values( componentsMenuOptions )[0].source;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( component != firstComponent );

      // Encerra função caso componente alvo não exista no menu de componentes
      if( !Object.values( componentsMenuOptions ).some( option => option.source == component ) ) return false;

      // Determina qual componente será o novo a estar visível, e o revela
      return this.changeVisibleComponent( component == visibleComponent ? firstComponent : component );
    }

    /// Altera conteúdo visível na área de informações de cartas para o de sua temática durante tempo em que cursor pairar em sua imagem
    content.toggleCardFlavor = function() {
      // Apenas executa função se em moldura existir uma carta
      if( this.type != 'card' ) return false;

      // Identificadores
      var visibleComponent = this.container.info.bodyComponents.find( component => component.visible ),
          cardFlavor = this.container.info.cardFlavor;

      // Não executa função caso temática da carta já esteja visível
      if( cardFlavor == visibleComponent ) return;

      // Adiciona evento para restaurar visibilidade de componente atualmente visível na área de informações
      this.container.body.front.once( 'mouseout', resetVisibleComponent );

      // Troca visibilidade entre a temática da carta e o componente atualmente visível
      return this.changeVisibleComponent( cardFlavor );

      // Restaura visibilidade do componente originalmente visível no corpo da área de informações
      function resetVisibleComponent() {
        // Não executa função caso componente visível não seja mais o da temática da carta
        if( !cardFlavor.visible ) return;

        // Restauração da visibilidade
        return frame.content.changeVisibleComponent( visibleComponent );
      }
    }
  }

  // Define moldura em foco
  GameFrame.setFocusedFrame = function( targetFrame ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( m.GameScreen.current.frames.includes( targetFrame ) );

    // Captura moldura atualmente em foco, se existente
    var focusedFrame = m.GameScreen.current.frames.find( frame => frame.isInFocus );

    // Para caso exista uma moldura em foco
    if( focusedFrame ) {
      // Desfaz foco da moldura
      focusedFrame.isInFocus = false;

      // Atualiza renderização da moldura
      focusedFrame.draw();

      // Caso moldura alvo tenha sido a em foco, encerra a função
      if( targetFrame == focusedFrame ) return targetFrame;
    }

    // Coloca moldura alvo em foco
    targetFrame.isInFocus = true;

    // Atualiza renderização da moldura
    targetFrame.draw();

    // Retorna moldura alvo
    return targetFrame;
  }

  // Exibe o conteúdo da carta alvo em dada moldura
  GameFrame.showCard = function ( eventData = {} ) {
    // Identificadores
    var card = this,
        screenFrames = m.GameScreen.current.frames,
        focusedFrame = screenFrames.find( frame => frame.isInFocus ),
        targetDisplayFrame = focusedFrame ?? ( function () {
          // Identifica moldura a exibir conteúdo da carta em função da tela em que jogo está
          switch( m.GameScreen.current.name ) {
            // Tela de partidas
            case 'board-screen': {
              // Identificadores
              let deck = card.deck ?? card.summoner.deck;

              // Atribui moldura em função da paridade do jogador da carta
              switch( deck.owner.parity ) {
                case 'odd':
                  return m.GameMatch.current.flow.step instanceof m.ArrangementStep ? screenFrames[2] : screenFrames[0];
                case 'even':
                  return m.GameMatch.current.flow.step instanceof m.ArrangementStep ? screenFrames[3] : screenFrames[1];
              }
            }
            // Tela de montagem de baralhos
            case 'deck-building-screen':
              return m.GameScreen.current.infoContainer.nextDisplayFrame;
            // Tela de visualização de baralhos
            case 'deck-viewing-screen':
              return m.GameScreen.current.infoContainer.sections.cardsFrame;
            default:
              return;
          }
        } )(),
        formerComponent = targetDisplayFrame?.content.container?.info?.bodyComponents?.find( component => component.visible );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( card instanceof m.Card );

    // Não continua função caso não tenha sido encontrada uma moldura para exibir conteúdo da carta
    if( !targetDisplayFrame ) return;

    // Para caso tela atual seja a de montagem de baralhos
    if( m.GameScreen.current.name == 'deck-building-screen' ) {
      // Identificadores
      let infoContainer = m.GameScreen.current.infoContainer,
          { sections } = infoContainer;

      // Encerra função caso carta alvo tenha o mesmo nome de uma que já esteja sendo exibida por alguma moldura
      for( let frame of [ 'leftFrame', 'rightFrame' ] )
        if( sections[ frame ]?.content.container?.source.name == card.name ) return false;

      // Define próxima moldura a exibir o conteúdo de uma carta
      infoContainer.nextDisplayFrame = !sections.rightFrame || targetDisplayFrame == sections.rightFrame ? sections.leftFrame : sections.rightFrame;
    }

    // Delega exibição da carta para moldura alvo
    targetDisplayFrame.content.init( card );

    // Caso tenha existido um elemento sendo exibido antes do atual, altera componente visível da moldura para o que era anteriormente visível, quando aplicável
    if( formerComponent )
      targetDisplayFrame.content.changeVisibleComponent( targetDisplayFrame.content.container.info.bodyComponents.find(
        component => component.name == formerComponent.name
      ) );
  }
}

/// Propriedades do protótipo
GameFrame.prototype = Object.create( PIXI.Graphics.prototype, {
  // Construtor
  constructor: { value: GameFrame }
} );
