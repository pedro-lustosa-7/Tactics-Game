// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Weapon = function ( config = {} ) {
  // Identificadores
  var { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( [ 'one-handed', 'two-handed', 'multi-handed' ].includes( typeset.wielding ) );
    m.oAssert( [ 'small', 'medium', 'large' ].includes( typeset.size ) );
    m.oAssert( [ 'bludgeon', 'sword', 'axe', 'spear', 'shield', 'sling', 'bow', 'crossbow' ].includes( typeset.role.name ) );
    m.oAssert( [ 'melee', 'ranged' ].includes( typeset.role.type ) );
    m.oAssert( typeset.size != 'large' || ![ 'sword', 'bow', 'crossbow' ].includes( typeset.role.name ) );
    m.oAssert( stats.effectivity.current.attacks.every(
      attack => [ 'name', 'staticModifier', 'damage', 'penetration', 'recovery', 'range' ].every( value => value in attack )
    ) );
    m.oAssert( stats.effectivity.current.defenses.every(
      defense => [ 'name', 'staticModifier', 'recovery' ].every( value => value in defense )
    ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    // Identificadores
    let [ attacks, defenses ] = [ stats.effectivity.current.attacks, stats.effectivity.current.defenses ],
        masterpieceModifier = typeset.grade == 'masterpiece' ? 1 : 0,
        sizeModifier = typeset.size == 'large' ? 3 : typeset.size == 'medium' ? 2 : 1;

    // Efetividade

    /// Ajusta ataques
    for( let attack of attacks ) {
      // Ajusta danos
      for( let damageType in attack.damage ) {
        // Multiplica dano por modificador de tamanho
        attack.damage[ damageType ] *= sizeModifier;

        // Adiciona a danos físicos modificador de obra-prima
        if( [ 'blunt', 'slash', 'pierce' ].includes( damageType ) ) attack.damage[ damageType ] += masterpieceModifier;
      }

      // Multiplica penetração pelo modificador de tamanho
      attack.penetration *= sizeModifier;

      // Adiciona à recuperação modificador de obra-prima
      attack.recovery += masterpieceModifier;

      // Alcance

      /// Para caso não seja arremessar
      if( attack.name != 'throw' ) {
        // Captura o índice de sua extensão
        let digitIndex = attack.range.search( /\d/ );

        // Adiciona ao alcance modificador de tamanho
        attack.range = attack.range.slice( 0, digitIndex ) + ( Number( attack.range.slice( digitIndex ) ) + sizeModifier );
      }
    }

    /// Adiciona à recuperação de defesas modificador de obra-prima, se aplicável
    if( masterpieceModifier ) for( let defense of defenses ) defense.recovery += masterpieceModifier;
  }

  /// Ordem da carta em grades
  this.gridOrder = this.constructor.gridOrder + ( function () {
    switch( typeset.size ) {
      case 'small':
        return typeset.grade == 'masterpiece' ? 1 : 0;
      case 'medium':
        return typeset.grade == 'masterpiece' ? 3 : 2;
      case 'large':
        return typeset.grade == 'masterpiece' ? 5 : 4;
    }
  } )();

  // Superconstrutor
  m.Equipment.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Weapon.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.Equipment.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof Weapon );

    // Atribuição de propriedades iniciais

    /// Usa arma
    weapon.use = function() {
      // Identificadores
      var rank = !this.attacher.content.stats.effectivity.maneuvers.primary.source ? 'primary' : 'secondary';

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.activity == 'active' );
        m.oAssert( this.attacher.isInUse );
      }

      // Encerra função caso equipamento já esteja sendo usado
      if( this.isInUse ) return false;

      // Sinaliza início da mudança de uso
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher ) m.events.cardUseStart.useIn.emit( eventTarget, { useTarget: this } );

      // Adiciona equipamento a mãos do vinculante, ou encerra função caso isso não tenha sido possível
      if( !this.attacher.hands.put( this, rank ) ) return false;

      // Identifica que equipamento está sendo usado
      this.isInUse = true;

      // Itera por tipos de vinculação do equipamento
      for( let attachmentType in this.attachments ) {
        // Usa equipamentos vinculados
        for( let attachment of this.attachments[ attachmentType ] )
          if( attachment instanceof m.Equipment ) attachment.use();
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
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher ) m.events.cardUseStart.useOut.emit( eventTarget, { useTarget: this } );

      // Desusa equipamentos vinculados
      for( let attachmentType in this.attachments ) {
        for( let attachment of this.attachments[ attachmentType ] ) {
          if( attachment instanceof m.Equipment ) attachment.disuse();
        }
      }

      // Remove equipamento de mãos do vinculante, ou encerra função caso isso não tenha sido possível
      if( !this.attacher.hands.release( this ) ) return false;

      // Identifica que equipamento não está mais sendo usado
      this.isInUse = false;

      // Sinaliza fim da mudança de uso
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher ) m.events.cardUseEnd.useOut.emit( eventTarget, { useTarget: this } );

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

    /// Vinculação
    typeset.attachability = m.Humanoid;

    /// Uso
    typeset.usage = 'dynamic';

    /// Equipagem
    typeset.equipage = 'weapon';

    /// Atuação
    typeset.role = {};

    /// Empunhadura
    typeset.wielding = '';
  }
}

/// Propriedades do protótipo
Weapon.prototype = Object.create( m.Equipment.prototype, {
  // Construtor
  constructor: { value: Weapon }
} );
