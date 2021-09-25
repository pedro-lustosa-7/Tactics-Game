// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Weapon = function ( config ) {
  // Identificadores
  var [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.app.isInDevelopment ) {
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
  typeset: {
    let role = typeset.role;

    // Tipo de atuação
    role.type = ( function () {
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
  stats: {
    let [ attributes, attacks, defenses ] = [ stats.attributes, stats.effectivity.current.attacks, stats.effectivity.current.defenses ],
        masterpieceModifier = typeset.status == 'masterpiece' ? 1 : 0,
        sizeModifier = typeset.size == 'large' ? 3 : typeset.size == 'medium' ? 2 : 1;

    // Atributos
    attributes.increase( 4 * masterpieceModifier + 10 * ( sizeModifier - 1 ), 'health' );

    // Efetividade

    /// Ataques
    for( let attack of attacks ) {
      // Dano
      for( let damageType in attack.damage ) {
        attack.damage[ damageType ] *= sizeModifier;

        if( [ 'concussion', 'pierce', 'slash' ].includes( damageType ) ) attack.damage[ damageType ] += masterpieceModifier;
      }
      // Penetração
      attack.penetration *= sizeModifier;

      // Recuperação
      attack.recovery += masterpieceModifier;

      // Alcance

      /// Caso não seja arremessar
      if( attack.name != 'throw' ) {
        let digitIndex = attack.range.search( /\d/ );
        attack.range = attack.range.slice( 0, digitIndex ) + ( Number( attack.range.slice( digitIndex ) ) + sizeModifier );
      }
    }

    /// Defesas
    if( masterpieceModifier ) for( let defense of defenses ) defense.recovery += masterpieceModifier;
  }

  /// Ordem da carta em grades
  this.gridOrder = this.constructor.gridOrder + ( function () {
    switch( typeset.size ) {
      case 'small':
        return typeset.status == 'masterpiece' ? 1 : 0;
      case 'medium':
        return typeset.status == 'masterpiece' ? 3 : 2;
      case 'large':
        return typeset.status == 'masterpiece' ? 5 : 4;
    }
  } )();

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
      if( m.app.isInDevelopment ) m.oAssert( weapon instanceof Weapon );

      // Atribuição de propriedades iniciais

      /// Usa arma
      weapon.use = function( rank = 'primary' ) {
        // Validação
        if( m.app.isInDevelopment ) m.oAssert( this.activity == 'active' );

        // Encerra função caso equipamento já esteja sendo usado
        if( this.isInUse ) return false;

        // Sinaliza início da mudança de uso
        for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher ) m.events.cardUseStart.useIn.emit( eventTarget, { useTarget: this } );

        // Adiciona equipamento a mãos do vinculante, ou encerra função caso isso não tenha sido possível
        if( !this.attacher.hands.put( this, rank ) ) return false;

        // Identifica que equipamento está sendo usado
        this.isInUse = true;

        // Usa equipamentos vinculados
        for( let attachmentType in this.attachments ) {
          for( let attachment of this.attachments[attachmentType] ) {
            if( attachment instanceof m.Equipment ) attachment.use();
          }
        }

        // Sinaliza fim da mudança de uso
        for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher ) m.events.cardUseEnd.useIn.emit( eventTarget, { useTarget: this } );

        // Retorna equipamento
        return this;
      }

      /// Desusa arma
      weapon.disuse = function() {
        // Encerra função caso equipamento não esteja sendo usado
        if( !this.isInUse ) return false;

        // Sinaliza início da mudança de uso
        for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher ) m.events.cardUseStart.useOut.emit( eventTarget, { disuseTarget: this } );

        // Desusa equipamentos vinculados
        for( let attachmentType in this.attachments ) {
          for( let attachment of this.attachments[attachmentType] ) {
            if( attachment instanceof m.Equipment ) attachment.disuse();
          }
        }

        // Remove equipamento de mãos do vinculante, ou encerra função caso isso não tenha sido possível
        if( !this.attacher.hands.release( this ) ) return false;

        // Identifica que equipamento não está mais sendo usado
        this.isInUse = false;

        // Sinaliza fim da mudança de uso
        for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher ) m.events.cardUseEnd.useOut.emit( eventTarget, { disuseTarget: this } );

        // Retorna equipamento
        return this;
      }

      // Atribuição de propriedades de 'maxAttachments'
      let maxAttachments = weapon.maxAttachments;

      /// Apetrechos
      maxAttachments.implement = 1;

      /// Magias
      maxAttachments.magic = 1;

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Vinculamento
      typeset.attachability = m.Humanoid;

      /// Uso
      typeset.usage = 'dynamic';

      /// Equipagem
      typeset.equipage = 'weapon';

      /// Atuação
      typeset.role = {};

      /// Empunhadura
      typeset.wielding = '';

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = weapon.content.stats.attributes.current;

      /// Vida
      currentAttributes.health = 0;
    }
  }
} );

/// Propriedades do protótipo
Weapon.prototype = Object.create( m.Equipment.prototype, {
  // Construtor
  constructor: { value: Weapon }
} );
