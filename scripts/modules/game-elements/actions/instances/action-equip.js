// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionEquip = function ( config = {} ) {
  // Iniciação de propriedades
  ActionEquip.init( this );

  // Identificadores
  var { trigger } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( trigger instanceof m.Humanoid );
    m.oAssert( !trigger.isToken );
    m.oAssert( trigger.activity == 'active' );
  }

  // Superconstrutor
  m.GameAction.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionEquip.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionEquip );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-equip';

    /// Palcos do fluxo
    action.targetStages = [ m.AllocationStep, m.RedeploymentPeriod ];

    /// Identifica nome da superação
    action.superActionName = 'action-activate';

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var { trigger } = this;

      // Adiciona esta ação ao arranjo de ações atuais
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      new m.RemovableBar( {
        name: this.name,
        barText: 'Escolhe o equipamento alvo, com um duplo clique.',
        cancelAction: this.dispose.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let target = this.target = yield;

      // Comete ação
      return this.commit();
    }

    /// Valida alvo da ação
    action.validateTarget = function ( target ) {
      // Identificadores
      var [ triggerDeck, targetDeck ] = [ this.trigger.deck, target.deck ?? target.summoner?.deck ],
          [ triggerOwner, targetOwner ] = [ triggerDeck?.owner, targetDeck?.owner ];

      // Validação do componente
      if( target instanceof m.CardSlot )
        return target.card ? null : m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve ser uma carta.', 'warning', 'lowered' ) :
          false;

      // Validação do jogador
      if( triggerOwner != targetOwner )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve ser uma carta tua.', 'warning', 'lowered' ) :
          false;

      // Validação do tipo primitivo
      if( !( target instanceof m.Equipment ) )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve ser um equipamento.', 'warning', 'lowered' ) :
          false;

      // Validação do tipo de vinculamento
      if( target.isEmbedded )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve ser um equipamento externo.', 'warning', 'lowered' ) :
          false;

      // Validação da atividade
      if( target.activity != 'suspended' )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve estar suspenso.', 'warning', 'lowered' ) :
          false;

      // Caso o alvo do equipamento seja um humanoide, tenta o equipar em acionante, e, havendo sucesso, prossegue com execução da ação
      if( target.content.typeset.attachability == m.Humanoid ) return target.activate( this.trigger ) ? this.currentExecution.next( target ) : false;

      // Captura vinculados que podem ser o vinculante do alvo passado
      let validAttachers = this.trigger.getValidAttachments( target.content.effects.validateAttacher );

      // Validação de vinculantes válidos para o alvo
      if( !validAttachers.length )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O acionante não tem vinculantes possíveis para o equipamento alvo.', 'warning', 'lowered' ) :
          false;

      // Caso haja apenas 1 vinculante válido, tenta vincular a ele equipamento alvo, e, havendo sucesso, prossegue com execução da ação
      if( validAttachers.length == 1 ) return target.activate( validAttachers[ 0 ] ) ? this.currentExecution.next( target ) : false;

      // Inseri modal de seleção do vinculante para o equipamento alvo
      return new m.SelectModal( {
        text: 'Seleciona o vinculante para o equipamento alvo.',
        inputsArray: validAttachers.map( function ( attacher ) {
          return {
            text: `${attacher.content.title} (${attacher.isEmbedded ? 'Embutido' : 'Em ' + attacher.slot.name.slice( attacher.slot.name.indexOf( '-' ) + 1 )})`,
            action: function () {
              // Tenta vincular equipamento ao vinculante escolhido, e, caso isso não tenha sido possível, emite som de ação negada
              if( !target.activate( attacher ) ) return m.assets.audios.soundEffects[ 'click-deny' ].play();

              // Emite som de avanço da ação
              m.assets.audios.soundEffects[ 'click-next' ].play();

              // Prossegue com execução da ação
              return action.currentExecution.next( target );
            }
          }
        } ),
        isToRemoveAfterAction: true,
        isSilent: true
      } ).insert();
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de cometimento
    commitment.type = 'proactive';

    /// Subtipo de cometimento
    commitment.subtype = 'full';
  }

  // Controla disponibilidade de ação para a carta alvo
  ActionEquip.controlAvailability = function ( eventData = {} ) {
    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-equip' );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Humanoid );
      m.oAssert( !card.isToken );
      m.oAssert( !eventCategory || eventCategory == 'card-activity' );
    }

    // Para caso carta esteja ativa
    if( card.activity == 'active' ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionEquip( { trigger: card } ) );
    }
    // Do contrário
    else {
      // Remove ação, caso ela exista no arranjo de ações da carta
      if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
    }
  }
}

/// Propriedades do protótipo
ActionEquip.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionEquip }
} );
