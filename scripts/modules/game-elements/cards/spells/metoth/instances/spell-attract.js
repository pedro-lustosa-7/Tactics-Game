// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SpellAttract = function ( config = {} ) {
  // Iniciação de propriedades
  SpellAttract.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  SpellAttract.init = function ( spell ) {
    // Chama 'init' ascendente
    m.Metoth.init( spell );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( spell instanceof SpellAttract );

    // Atribuição de propriedades iniciais

    /// Nome
    spell.name = 'spell-attract';

    // Atribuição de propriedades de 'content'
    let content = spell.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.CardSlot;

    /// Disponibilidade
    typeset.availability = 3;

    /// Duração
    typeset.duration = 'persistent';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R3';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 3;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 1;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 4;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Ativa efeito da magia
    effects.enable = function () {
      // Não executa função caso magia não esteja em uso
      if( !spell.isInUse ) return false;

      // Identificadores
      var postCombat = matchFlow.round.getChild( 'post-combat-break-period' );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( spell.target instanceof typeset.attachability );

      // Adiciona evento para preparar efeito a ocorrer no pós-combate
      m.events.flowChangeEnd.begin.add( postCombat, postCombat.setSpellEffect, { context: spell } );

      // Adiciona validação para ocupantes em alvo que sejam diretamente mirados por disparos mágicos
      m.Spell.customValidateTarget.push( {
        name: spell.getMatchId(),
        checkIfCanValidate: checkIfCanValidate,
        validate: validate
      } );

      // Indica que efeito da magia está ativo
      this.isEnabled = true;

      // Retorna magia
      return spell;

      // Funções

      /// Para verificar se alvo pode ser validado
      function checkIfCanValidate( spellTarget, action ) {
        // Caso ação não seja 'canalizar', invalida validação
        if( !( action instanceof m.ActionChannel ) ) return false;

        // Caso magia da ação não seja um disparo mágico, invalida validação
        if( !action.target.isShot ) return false;

        // Caso alvo da magia não seja um ente, invalida validação
        if( !( spellTarget instanceof m.Being ) ) return false;

        // Caso casa em que alvo da magia esteja não seja a vinculada a esta magia, invalida validação
        if( spellTarget.slot != spell.target ) return false;

        // Indica que alvo pode ser validado
        return true;
      }

      /// Para validar o alvo
      function validate( spellTarget, action ) {
        // Caso potência prevista da magia da ação não seja maior que o dobro desta, invalida seu alvo
        if( action.target.gaugePotency( action ) <= spell.content.stats.current.potency * 2 )
          return m.noticeBar.show( m.languages.notices.getInvalidationText( 'spell-potency-must-be-greater-than-spell-attract-potency' ) );

        // Indica que alvo é válido
        return true;
      }
    }

    /// Desativa efeito da magia
    effects.disable = function () {
      // Não executa função caso magia não esteja em uso
      if( !spell.isInUse ) return spell;

      // Identificadores
      var postCombat = matchFlow.round.getChild( 'post-combat-break-period' ),
          validationIndex = m.Spell.customValidateTarget.findIndex( validationObject => validationObject.name == spell.getMatchId() );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( spell.target instanceof typeset.attachability );

      // Remove evento para preparar efeito a ocorrer no pós-combate
      m.events.flowChangeEnd.begin.remove( postCombat, postCombat.setSpellEffect, { context: spell } );

      // Caso validação da magia exista no arranjo de validações próprias de alvos de magias, retira-a de lá
      if( validationIndex != -1 ) m.Spell.customValidateTarget.splice( validationIndex, 1 );

      // Indica que efeito da magia está inativo
      this.isEnabled = false;

      // Retorna magia
      return spell;
    }

    /// Aplica efeito da magia a ser resolvido no pós-combate
    effects.applyPostCombatEffect = function () {
      // Não executa função caso efeito da magia não esteja mais ativo
      if( !this.isEnabled ) return;

      // Não executa função caso casa mirada pela magia já tenha alcançado seu limite de mana vinculável
      if( spell.target.attachments.mana >= spell.target.maxAttachments.mana ) return;

      // Identificadores
      var { target: cardSlot } = spell,
          adjacentSlots = cardSlot.getAdjacentSlots().sort( sortCardSlots );

      // Itera por casas adjacentes à casa alvo
      for( let slot of adjacentSlots ) {
        // Operação para enquanto casa alvo tiver mana e casa mirada pela magia puder receber mana
        while( slot.attachments.mana && cardSlot.maxAttachments.mana > cardSlot.attachments.mana ) {
          // Desvincula 1 ponto de mana da casa alvo
          slot.detach( 1, 'mana' );

          // Vincula 1 ponto de mana à casa mirada pela magia
          cardSlot.attach( 1, 'mana' );
        }
      }

      // Funções

      /// Ordena casas a sofrerem o efeito da magia
      function sortCardSlots( a, b ) {
        // Identificadores
        var slotValues = [],
            spellOwner = spell.getRelationships().owner;

        // Atribuição de pontuação comparativa
        for( let slot of [ a, b ] ) {
          // Identificadores
          let slotValue = '',
              slotSuffix = slot.name.replace( /^.+-/g, '' ),
              [ slotLetter, slotNumber ] = [ slotSuffix[ 0 ], slotSuffix[ 1 ] ],
              slotOwner = slot.owner;

          // Por letra
          slotValue += slotLetter == 'A' ? '1' : slotLetter == 'B' ? '2' : '3';

          // Por dono
          slotValue += !slotOwner ? '0' : slotOwner == spellOwner ? '1' : '2';

          // Por coluna
          slotValue += slotNumber;

          // Captura da pontuação da casa
          slotValues.push( Number( slotValue ) );
        }

        // Compara valor da primeira casa com a segunda, e as ordena decrescentemente
        return slotValues[ 1 ] - slotValues[ 0 ];
      }
    }

    // Atribuição de propriedades de 'coins'
    let coins = spell.coins;

    /// Atual
    coins.current = 20;
  }

  // Ordem inicial das variações desta carta na grade
  SpellAttract.gridOrder = m.data.cards.spells.push( SpellAttract );
}

/// Propriedades do protótipo
SpellAttract.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: SpellAttract }
} );
