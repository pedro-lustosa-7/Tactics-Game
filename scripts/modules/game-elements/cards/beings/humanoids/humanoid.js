// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Humanoid = function ( config ) {
  // Identificadores
  var [ content, typeset, stats, attributes ] = [ this.content, this.content.typeset, this.content.stats, this.content.stats.attributes ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert(
      [ 'swordman', 'maceman', 'axeman', 'spearman',
        'slinger', 'bowman', 'crossbowman',
        'theurgist', 'warlock', 'wizard', 'sorcerer'
      ].includes( typeset.role.name )
    );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Tipagem
  { let role = typeset.role;

    // Tipo do cargo
    role.type =
      ( function () {
        switch( role.name ) {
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

      /// Armaduras
      humanoid.armors = {};

      /// Equipa humanoide
      humanoid.equip = function ( equipment, attachmentType = 'external' ) {
        // Identificadores
        var [ equipmentSize, equipmentWeight ] = [ equipment.content.typeset.size, equipment.content.typeset.weight ],
            modifierWeight = equipmentWeight == 'heavy' ? 2 : equipmentWeight == 'medium' ? 1 : 0,
            currentEquipments = [];

        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( equipment instanceof m.Equipment );
          m.oAssert( !equipment.isEmbedded );

          // Para vinculados externos
          if( attachmentType == 'external' ) {
            m.oAssert( this.owner == equipment.owner );
            m.oAssert( this.isAt( m.Field ) );
          }
        }

        // Apenas equipa vinculante se sua contagem de peso permitir
        if( this.weightScore + modifierWeight > 5 ) return false;

        // Apenas equipa vinculante se seu tamanho corresponder ao do equipamento
        if( equipmentSize && this.content.typeset.size != equipmentSize ) return false;

        // Validação para armas
        if( equipment instanceof m.Weapon ) {
          // Captura armas atualmente em alvo
          for( let attachmentType in this.attachments ) {
            currentEquipments = currentEquipments.concat( this.attachments[ attachmentType ].filter( attachment => attachment instanceof m.Weapon ) );
          }

          // Impede que arma seja equipada caso isso exceda quantidade permitida em alvo
          if( currentEquipments.length >= 3 ) return false;
        }

        // Validação para armaduras
        if( equipment instanceof m.Armor ) {
          // Captura armaduras atualmente em alvo
          for( let attachmentType in this.attachments ) {
            currentEquipments = currentEquipments.concat( this.attachments[ attachmentType ].filter( attachment => attachment instanceof m.Armor ) );
          }

          // Impede que armadura seja equipada caso isso exceda quantidade permitida em alvo
          if( currentEquipments.length >= 2 ) return false;

          // Validação entre armaduras
          if( currentEquipments.length ) {
            let currentArmor = currentEquipments[0];

            // Impede que armadura seja equipada caso seu peso seja igual ao de já equipada
            if( currentArmor.content.typeset.weight == equipmentWeight ) return false;
          }
        }

        // Desequipa equipamento de vinculante atual, se existente
        equipment.attacher?.unequip( equipment );

        // Vincula equipamento a novo vinculante
        this.attach( equipment, attachmentType );

        // Adiciona peso do equipamento à contagem de peso de seu vinculante
        this.weightScore += modifierWeight;

        // Se equipamento for um vinculado embutido, captura sua relação, trata-o e encerra execução da função
        if( attachmentType == 'embedded' ) {
          equipment.isEmbedded = true;

          equipment.owner = this.owner;
          equipment.activity = 'inactive';

          return equipment;
        }

        // Ativa equipamento
        equipment.activity = 'active';

        // Ativa efeito do equipamento, se ele for monovigente
        if( equipment.content.typeset.availability == 'static' ) equipment.use();

        // Retorna equipamento vinculado
        return equipment;
      };

      /// Desequipa humanoide
      humanoid.unequip = function ( equipment ) {
        // Identificadores
        var equipmentWeight = equipment.content.typeset.weight,
            modifierWeight = equipmentWeight == 'heavy' ? 2 : equipmentWeight == 'medium' ? 1 : 0;

        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( equipment instanceof m.Equipment );
          m.oAssert( this.owner == equipment.owner );

          // Para vinculados embutidos
          if( equipment.isEmbedded ) m.oAssert( !this.isAt( m.Field ) );
        }

        // Apenas desequipa humanoide se ele for o vinculante do equipamento
        if( equipment.attacher != this ) return false;

        // Desativa efeito do equipamento
        equipment.disuse();

        // Inativa equipamento
        equipment.activity = 'inactive';

        // Desvincula equipamento se ele for um vinculado externo; do contrário, encerra execução da função
        if( !this.detach( equipment ) ) return equipment;

        // Retira peso do equipamento da contagem de peso de seu vinculante
        this.weightScore -= modifierWeight;

        // Retorna equipamento desvinculado
        return equipment;
      };

      // Atribuição de propriedades de 'hands'
      let hands = humanoid.hands;

      /// Totais
      hands.total = 2;

      /// Disponíveis
      hands.available = hands.total;

      // Atribuição de propriedades de 'armors'
      let armors = humanoid.armors;

      /// Armadura primária
      armors.primary = {};

      /// Armadura secundária
      armors.secondary = {};

      // Atribuição de propriedades de 'content'
      let content = humanoid.content;

      /// Exibe o cargo do humanoide em formato para renderização
      content.displayStatus = function ( level ) {
        switch( level ) {
          case 1:
            return this.stats.combativeness.channeling ? 'Noviço' : 'Recruta';
          case 2:
            return this.stats.combativeness.channeling ? 'Discípulo' : 'Regular';
          case 3:
            return this.stats.combativeness.channeling ? 'Adepto' : 'Veterano';
          case 4:
            return this.stats.combativeness.channeling ? 'Mestre' : 'de Elite';
        }
      }

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Cargo
      typeset.role = {};

      /// Experiência
      typeset.experience = {};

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
