// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Weapon = function ( config ) {
  // Identificadores
  var [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( [ 'one-handed', 'two-handed', 'multi-handed' ].includes( typeset.wielding ) );
    m.oAssert( [ 'small', 'medium', 'large' ].includes( typeset.size ) );
    m.oAssert( [ 'club', 'sword', 'axe', 'spear', 'shield', 'sling', 'bow', 'crossbow' ].includes( typeset.role.name ) );
    m.oAssert( typeset.size != 'large' || ![ 'sword', 'bow', 'crossbow' ].includes( typeset.role.name ) );
    m.oAssert( stats.effectivity.current.attacks.every(
      attack => [ 'name', 'modifier', 'damage', 'penetration', 'recovery', 'range' ].every( value => value in attack )
    ) );
    m.oAssert( stats.effectivity.current.defenses.every(
      defense => [ 'name', 'modifier', 'recovery' ].every( value => value in defense )
    ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Tipagem
  { let role = typeset.role;

    // Tipo da função
    role.type =
      ( function () {
        switch( role.name ) {
          case 'sword':
          case 'club':
          case 'axe':
          case 'spear':
          case 'shield':
            return 'melee';
          case 'sling':
          case 'bow':
          case 'crossbow':
            return 'ranged';
        }
      } )();
  }

  //// Estatísticas
  { let [ attributes, attacks, defenses ] = [ stats.attributes, stats.effectivity.current.attacks, stats.effectivity.current.defenses ],
        modifierMasterpiece = typeset.status == 'masterpiece' ? 1 : 0,
        modifierSize = typeset.size == 'large' ? 3 : typeset.size == 'medium' ? 2 : 1;

    // Atributos
    attributes.increase( 4 * modifierMasterpiece + 10 * ( modifierSize - 1 ), 'health' );

    // Efetividade

    /// Ataques
    for( let attack of attacks ) {
      // Dano
      for( let damageType in attack.damage ) {
        attack.damage[ damageType ] *= modifierSize;

        if( [ 'concussion', 'slashing', 'piercing' ].includes( damageType ) ) attack.damage[ damageType ] += modifierMasterpiece;
      }
      // Penetração
      attack.penetration *= modifierSize;

      // Recuperação
      attack.recovery += modifierMasterpiece;

      // Alcance
      let digitIndex = attack.range.search( /\d/ );
      attack.range = attack.range.slice( 0, digitIndex ) + ( Number( attack.range.slice( digitIndex ) ) + modifierSize );
    }

    /// Defesas
    if( modifierMasterpiece ) for( let defense of defenses ) defense.recovery += modifierMasterpiece;
  }

  // Superconstrutor
  m.Equipment.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Weapon, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Equipment.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof Weapon );

      // Atribuição de propriedades iniciais

      /// Equipa arma
      weapon.equip = function ( equipment, attachmentType = 'embedded' ) {
        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( equipment instanceof m.Implement );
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

        // Validação da quantidade de equipamentos
        { let [ currentEquipments, maxEquipments ] = [ [], 1 ];

          // Captura apetrechos atualmente em alvo
          for( let attachmentType in this.attachments )
            currentEquipments = currentEquipments.concat( this.attachments[ attachmentType ].filter( attachment => attachment instanceof m.Implement ) );

          // Impede que equipamento seja equipado caso isso exceda quantidade máxima permitida em alvo
          if( currentEquipments.length >= maxEquipments ) return false;
        }

        // Desequipa equipamento de vinculante atual, se existente
        equipment.attacher?.unequip( equipment );

        // Vincula equipamento a novo vinculante
        this.attach( equipment, attachmentType );

        // Se equipamento não for um vinculado embutido, encerra função
        if( attachmentType != 'embedded' ) return equipment;

        // Captura identificação do equipamento como um vinculado embutido
        equipment.isEmbedded = true;

        // Alinha baralho do equipamento com o de seu vinculante
        equipment.deck = this.deck;

        // Retorna equipamento vinculado
        return equipment;
      }

      /// Desequipa arma
      weapon.unequip = function ( equipment ) {
        // Validação
        if( m.gameWindow.developmentEnv ) {
          m.oAssert( equipment instanceof m.Implement );
          m.oAssert( this.deck == equipment.deck );
          m.oAssert( !equipment.isEmbedded );
        }

        // Encerra função caso equipamento não esteja em vinculante alvo
        if( equipment.attacher != this ) return false;

        // Desusa equipamento
        equipment.disuse();

        // Desvincula equipamento
        this.detach( equipment );

        // Retorna equipamento desvinculado
        return equipment;
      }

      /// Usa arma
      weapon.use = function( rank = 'primary' ) {
        // Validação
        if( m.gameWindow.developmentEnv ) m.oAssert( this.activity == 'active' );

        // Adiciona equipamento a mãos do vinculante
        return this.attacher.hands.put( this, rank );
      }

      /// Desusa arma
      weapon.disuse = function() {
        // Remove equipamento de mãos do vinculante
        return this.attacher.hands.release( this );
      }

      // Atribuição de propriedades de 'content'
      let content = weapon.content;

      /// Equipagem do equipamento para renderização
      content.displayEquipage = 'Arma';

      // Atribuição de propriedades de 'content.titleIcon'
      let titleIcon = content.titleIcon;

      /// Nome do ícone
      titleIcon.name = 'dummy-icon';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = [ m.Humanoid ];

      /// Uso
      typeset.usage = 'dynamic';

      /// Equipagem
      typeset.equipage = 'weapon';

      /// Função
      typeset.role = {};

      /// Empunhadura
      typeset.wielding = '';

      // Atribuição de propriedades de 'content.stats.attributes.base'
      let baseAttributes = content.stats.attributes.base;

      /// Vida
      baseAttributes.health = 0;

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
    }
  }
} );

/// Propriedades do protótipo
Weapon.prototype = Object.create( m.Equipment.prototype, {
  // Construtor
  constructor: { value: Weapon }
} );
