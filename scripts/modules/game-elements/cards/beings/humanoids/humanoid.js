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
    m.oAssert( [ 'rookie', 'novice', 'regular', 'disciple', 'veteran', 'adept', 'elite', 'master' ].includes( typeset.experience.status ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Tipagem
  { let [ role, experience ] = [ typeset.role, typeset.experience ];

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

    // Nível de experiência
    if( !experience.level ) experience.level =
      ( function () {
        switch( experience.status ) {
          case 'rookie':
          case 'novice':
            return 1;
          case 'regular':
          case 'disciple':
            return 2;
          case 'veteran':
          case 'adept':
            return 3;
          case 'elite':
          case 'master':
            return 4;
        }
      } )();
  }

  //// Estatísticas
  { let [ roleType, combativeness, effectivity ] = [ typeset.role.type, stats.combativeness, stats.effectivity ];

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

    // Efetividade

    /// Ataque primário
    effectivity.attacks.primary = effectivity.attacks.base.slice();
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

      /// Equipa humanóide
      humanoid.equip = function ( equipment ) {
        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( equipment instanceof m.Equipment );
          m.oAssert( this.owner == equipment.owner );
          m.oAssert( this.isAt( m.Field ) );
        }

        if( equipment instanceof m.Weapon ) {
          // Apenas equipa armas cujo tamanho corresponde com o do alvo
          if( this.content.typeset.size != equipment.content.typeset.size ) return false;

          // Impede que arma seja equipada caso já existam 3 ou mais armas vinculadas ao alvo
          let equippedWeapons = [];

          for( let attachmentType in this.attachments ) {
            equippedWeapons.concat( this.attachments[ attachmentType ].filter( attachment => attachment instanceof m.Weapon ) );
          }

          if( equippedWeapons.length >= 3 ) return false;
        }

        // Desvincula equipamento de vinculante atual, se existente
        equipment.attacher?.detach( equipment );

        // Ativa equipamento
        equipment.activity = 'active';

        // Vincula equipamento a novo vinculante
        this.attach( equipment );

        // Retorna equipamento vinculado
        return equipment;
      };

      /// Desequipa humanóide
      humanoid.unequip = function ( equipment ) {
        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( equipment instanceof m.Equipment );
          m.oAssert( this.owner == equipment.owner );
        }

        // Desvincula equipamento
        if( !this.detach( equipment ) ) return false;

        // Alheia equipamento
        equipment.activity = 'unlinked';

        // Atualiza posição de equipamento em sua ala
        this.owner.pool.put( equipment );

        // Retorna equipamento desvinculado
        return equipment;
      };

      // Atribuição de propriedades de 'content.typeset'
      let typeset = humanoid.content.typeset;

      /// Cargo
      typeset.role = {};

      /// Experiência
      typeset.experience = {};

      // Atribuição de propriedades de 'content.stats.combativeness'
      let combativeness = humanoid.content.stats.combativeness;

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
