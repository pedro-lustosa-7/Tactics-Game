// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Humanoid = function ( config ) {
  // Identificadores
  var [ content, typeset, stats, attributes ] = [ this.content, this.content.typeset, this.content.stats, this.content.stats.attributes ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( [ 'small', 'medium', 'large' ].includes( typeset.size ) );
    m.oAssert( [
      'commander', 'rookie', 'regular', 'veteran', 'elite', 'novice', 'disciple', 'adept', 'master'
    ].includes( typeset.experience.status ) );
    m.oAssert( [
      'civilian', 'swordman', 'maceman', 'axeman', 'spearman', 'slinger', 'bowman', 'crossbowman', 'theurgist', 'warlock', 'wizard', 'sorcerer'
    ].includes( typeset.role.name ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Tipagem
  { let role = typeset.role;

    // Tipo do cargo
    role.type =
      ( function () {
        switch( role.name ) {
          case 'civilian':
          case 'swordman':
          case 'maceman':
          case 'axeman':
          case 'spearman':
            return 'melee';
          case 'slinger':
          case 'bowman':
          case 'crossbowman':
            return 'ranged';
          case 'theurgist':
          case 'warlock':
          case 'wizard':
          case 'sorcerer':
            return 'magical';
        }
      } )();
  }

  //// Estatísticas
  { let [ roleType, combativeness ] = [ typeset.role.type, stats.combativeness ];

    // Atributos
    switch( typeset.experience.level ) {
      case 0:
        for( let attribute of [ 'health', 'initiative', 'stamina', 'agility', 'will' ] ) attributes.decrease( 2, attribute );
        break;
      case 1:
        if( roleType == 'melee' ) {
          for( let attribute of [ 'initiative', 'will' ] ) attributes.decrease( 2, attribute );
        }
        else if( roleType == 'ranged' ) {
          for( let attribute of [ 'health', 'initiative', 'stamina', 'agility', 'will' ] ) attributes.decrease( 1, attribute );
        }
        else if( roleType == 'magical' ) {
          for( let attribute of [ 'health', 'stamina', 'agility' ] ) attributes.decrease( 2, attribute );
        }
        break;
      case 2:
        if( roleType == 'melee' ) {
          attributes.increase( 1, 'health' );
          attributes.decrease( 1, 'initiative' );
        }
        else if( roleType == 'magical' ) {
          attributes.decrease( 1, 'health' );
          attributes.increase( 1, 'initiative' );
        }
        break;
      case 3:
        if( roleType == 'melee' ) {
          for( let attribute of [ 'health', 'stamina', 'agility' ] ) attributes.increase( 1, attribute );
          attributes.decrease( 1, 'will' );
        }
        else if( roleType == 'ranged' ) {
          attributes.increase( 1, 'initiative' );
        }
        else if( roleType == 'magical' ) {
          for( let attribute of [ 'health', 'stamina', 'agility' ] ) attributes.decrease( 1, attribute );
          attributes.increase( 2, 'initiative' );
          attributes.increase( 1, 'will' );
        }
        break;
      case 4:
        if( roleType == 'melee' ) {
          for( let attribute of [ 'health', 'stamina', 'agility' ] ) attributes.increase( 2, attribute );
        }
        else if( roleType == 'ranged' ) {
          for( let attribute of [ 'health', 'initiative', 'stamina', 'agility', 'will' ] ) attributes.increase( 1, attribute );
        }
        else if( roleType == 'magical' ) {
          for( let attribute of [ 'initiative', 'will' ] ) attributes.increase( 2, attribute );
        }
        break;
      default:
        throw new Error( 'Invalid value for content.typeset.experience.level' );
    }

    // Combatividade

    /// De lutador
    Object.oAssign( combativeness.fighting, m.fighter );

    /// De canalizador
    if( combativeness.channeling ) Object.oAssign( combativeness.channeling, m.channeler );
  }

  // Superconstrutor
  m.Being.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Humanoid, {
  // Iniciação de propriedades
  init: {
    value: function ( humanoid ) {
      // Chama 'init' ascendente
      m.Being.init( humanoid );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( humanoid instanceof Humanoid );

      // Atribuição de propriedades iniciais

      /// Mãos
      humanoid.hands = {};

      /// Contagem de peso
      humanoid.weightScore = 0;

      /// Trajes
      humanoid.garments = {};

      /// Equipa humanoide
      humanoid.equip = function ( equipment, attachmentType = 'embedded' ) {
        // Identificadores
        var [ equipmentSize, equipmentWeight ] = [ equipment.content.typeset.size, equipment.content.typeset.weight ],
            modifierWeight = equipmentWeight == 'heavy' ? 2 : equipmentWeight == 'medium' ? 1 : 0;

        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( equipment instanceof m.Equipment );
          m.oAssert( !equipment.isEmbedded );
          m.oAssert( attachmentType in this.attachments );

          // Para vinculados externos
          if( attachmentType == 'external' ) {
            m.oAssert( this.activity == 'active' );
            m.oAssert( this.deck == equipment.deck );
          }

          // Para vinculados embutidos
          if( attachmentType == 'embedded' ) m.oAssert( !equipment.deck );
        }

        // Apenas equipa vinculante se ele já não estiver com mesmo equipamento
        if( this.attachments[ attachmentType ].includes( equipment ) ) return false;

        // Apenas equipa vinculante se seu tamanho corresponder ao do equipamento
        if( equipmentSize && this.content.typeset.size != equipmentSize ) return false;

        // Apenas equipa vinculante se sua contagem de peso permitir
        if( this.weightScore + modifierWeight > 5 ) return false;

        // Validação segundo equipagem
        equipageValidation: {
          let constructor = equipment instanceof m.Weapon ? m.Weapon : equipment instanceof m.Garment ? m.Garment : m.Implement,
              [ currentEquipments, maxEquipments ] = [ [], constructor == m.Weapon ? 3 : 2 ];

          // Captura equipamentos de mesma equipagem atualmente em alvo
          for( let attachmentType in this.attachments )
            currentEquipments = currentEquipments.concat( this.attachments[ attachmentType ].filter( attachment => attachment instanceof constructor ) );

          // Impede que equipamento seja equipado caso isso exceda quantidade máxima permitida em alvo
          if( currentEquipments.length >= maxEquipments ) return false;

          // Filtra trajes
          if( constructor != m.Garment ) break equipageValidation;

          // Validação entre trajes
          if( currentEquipments.length ) {
            let currentGarment = currentEquipments[0];

            // Impede que traje seja equipado caso seu peso seja igual ao de já equipado
            if( currentGarment.content.typeset.weight == equipmentWeight ) return false;
          }
        }

        // Desequipa equipamento de vinculante atual, se existente
        equipment.attacher?.unequip( equipment );

        // Vincula equipamento a novo vinculante
        this.attach( equipment, attachmentType );

        // Adiciona peso do equipamento à contagem de peso de seu vinculante
        this.weightScore += modifierWeight;

        // Se equipamento não for um vinculado embutido, encerra função
        if( attachmentType != 'embedded' ) return equipment;

        // Captura identificação do equipamento como um vinculado embutido
        equipment.isEmbedded = true;

        // Alinha baralho do equipamento com o de seu vinculante
        equipment.deck = this.deck;

        // Retorna equipamento vinculado
        return equipment;
      }

      /// Desequipa humanoide
      humanoid.unequip = function ( equipment ) {
        // Identificadores
        var equipmentWeight = equipment.content.typeset.weight,
            modifierWeight = equipmentWeight == 'heavy' ? 2 : equipmentWeight == 'medium' ? 1 : 0;

        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( equipment instanceof m.Equipment );
          m.oAssert( this.deck == equipment.deck );
          m.oAssert( !equipment.isEmbedded );
        }

        // Encerra função caso equipamento não esteja em vinculante alvo
        if( equipment.attacher != this ) return false;

        // Desusa equipamento
        equipment.disuse();

        // Desvincula equipamento
        this.detach( equipment );

        // Retira peso do equipamento da contagem de peso de seu vinculante
        this.weightScore -= modifierWeight;

        // Retorna equipamento desvinculado
        return equipment;
      }

      // Atribuição de propriedades de 'hands'
      let hands = humanoid.hands;

      /// Totais
      hands.total = 2;

      /// Disponíveis
      hands.available = hands.total;

      /// Coloca equipamento em mãos
      hands.put = function ( equipment, rank ) {
        // Identificadores
        var [ humanoidEffectivity, equipmentEffectivity ] = [ humanoid.content.stats.effectivity, equipment.content.stats.effectivity?.current ],
            wielding = equipment.content.typeset.wielding,
            modifierWielding = wielding == 'two-handed' ? 2 : wielding == 'no-handed' ? 0 : 1;

        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( humanoid.activity == 'active' );
          m.oAssert( [ m.Weapon, m.Implement ].some( constructor => equipment instanceof constructor ) );
          m.oAssert( [ 'primary', 'secondary' ].includes( rank ) );
        }

        // Não usa equipamento caso ele já esteja sendo usado
        if( [ humanoidEffectivity.primary.source, humanoidEffectivity.secondary.source ].includes( equipment ) ) return false;

        // Libera mãos para uso do equipamento
        humanoidEffectivity[ rank ].source?.disuse();
        if( this.available - modifierWielding < 0 ) humanoidEffectivity.primary.source.disuse();

        // Ajustes para armas
        if( equipment instanceof m.Weapon ) {
          // Reajusta efetividade alvo para primária caso não exista nenhum equipamento lá
          if( !humanoidEffectivity.primary.source ) rank = 'primary';

          // Reajusta posição de arma ainda usada por humanoide para que ela não seja sobrescrita pela nova
          if( rank == 'primary' && humanoidEffectivity.primary.source ) humanoidEffectivity.secondary = humanoidEffectivity.primary;
        }

        // Adiciona equipamento à efetividade de humanoide
        humanoidEffectivity[ rank ] = Object.assign( {}, equipmentEffectivity ?? {} );
        humanoidEffectivity[ rank ].source = equipment;

        // Ajuste da efetividade natural de humanoide

        /// Para armas, define-a como sua secundária, caso esta não exista
        if( equipment instanceof m.Weapon && !humanoidEffectivity.secondary.source )
          humanoidEffectivity.secondary = Object.assign( {}, humanoidEffectivity.natural.current )

        /// Para apetrechos, define-a como sua primária, caso esta não exista
        else if( equipment instanceof m.Implement && !humanoidEffectivity.primary.source )
          humanoidEffectivity.primary = Object.assign( {}, humanoidEffectivity.natural.current );

        // Atualiza mãos disponíveis de humanoide
        this.available -= modifierWielding;

        // Retorna equipamento
        return equipment;
      }

      /// Remove equipamento de mãos
      hands.release = function ( equipment ) {
        // Identificadores
        var effectivity = humanoid.content.stats.effectivity,
            wielding = equipment.content.typeset.wielding,
            modifierWielding = wielding == 'two-handed' ? 2 : wielding == 'no-handed' ? 0 : 1,
            rank = Object.keys( effectivity ).find( rank => effectivity[ rank ].source == equipment );

        // Validação
        if( m.gameWindow.developmentEnv ) m.oAssert( [ m.Weapon, m.Implement ].some( constructor => equipment instanceof constructor ) );

        // Remove equipamento de efetividade de humanoide, ou encerra função caso ele não esteja em uso
        switch( rank ) {
          case 'primary':
            if( effectivity.secondary.source?.content.typeset.equipage == 'implement' ) {
              effectivity.primary = Object.assign( {}, effectivity.natural.current );
            } else {
              effectivity.primary = effectivity.secondary;
              effectivity.secondary = effectivity.primary.source ? Object.assign( {}, effectivity.natural.current ) : {};
            }
            break;
          case 'secondary':
            effectivity.secondary = effectivity.primary.source ? Object.assign( {}, effectivity.natural.current ) : {};
            break;
          default:
            return false;
        }

        // Atualiza mãos disponíveis de humanoide
        this.available += modifierWielding;

        // Retorna equipamento
        return equipment;
      }

      // Atribuição de propriedades de 'garments'
      let garments = humanoid.garments;

      /// Traje primário
      garments.primary = {};

      /// Traje secundário
      garments.secondary = {};

      // Atribuição de propriedades de 'content'
      let content = humanoid.content;

      /// Exibe cargo do humanoide em formato para renderização
      content.getDisplayStatus = function ( status ) {
        switch( status ) {
          case 'rookie':
            return 'Recruta';
          case 'regular':
            return 'Regular';
          case 'veteran':
            return 'Veterano';
          case 'elite':
            return 'de Elite';
          case 'novice':
            return 'Noviço';
          case 'disciple':
            return 'Discípulo';
          case 'adept':
            return 'Adepto';
          case 'master':
            return 'Mestre';
        }
      }

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Cargo
      typeset.role = {};

      /// Experiência
      typeset.experience = {};

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = '';

      /// Tipo
      role.type = '';

      // Atribuição de propriedades de 'content.typeset.experience'
      let experience = typeset.experience;

      /// Posição
      experience.status = '';

      /// Nível
      experience.level = 0;

      // Atribuição de propriedades de 'content.stats.attributes.base'
      let baseAttributes = content.stats.attributes.base;

      /// Vida
      baseAttributes.health = 0;

      /// Iniciativa
      baseAttributes.initiative = 0;

      /// Vigor
      baseAttributes.stamina = 0;

      /// Agilidade
      baseAttributes.agility = 0;

      /// Vontade
      baseAttributes.will = 0;

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = content.stats.attributes.current;

      /// Propriedades espelham as dos atributos originais
      for( let attribute in baseAttributes ) currentAttributes[ attribute ] = baseAttributes[ attribute ];

      // Atribuição de propriedades de 'content.stats.attributes.icons'
      let attributeIcons = content.stats.attributes.icons;

      /// Iteração por atributos originais
      for( let attribute in baseAttributes ) {
        // Propriedades espelham as dos atributos originais
        attributeIcons[ attribute ] = {};

        // Nome do ícone
        attributeIcons[ attribute ].name = 'dummy-icon';

        // Texto mostrado pelo ícone ao pairar o mouse sobre si
        attributeIcons[ attribute ].hoverText = baseAttributes[ attribute ].toString();
      }

      // Atribuição de propriedades de 'content.stats.combativeness'
      let combativeness = content.stats.combativeness;

      /// Habilidade de luta
      combativeness.fighting = {};
    }
  }
} );

/// Propriedades do protótipo
Humanoid.prototype = Object.create( m.Being.prototype, {
  // Construtor
  constructor: { value: Humanoid }
} );
