// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionTransfer = function ( config = {} ) {
  // Iniciação de propriedades
  ActionTransfer.init( this );

  // Identificadores
  var { trigger } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( trigger instanceof m.Humanoid );
    m.oAssert( !trigger.isToken );
    m.oAssert( trigger.activity == 'active' );
    m.oAssert( trigger.getAllAttachments( 'external' ).some( attachment => attachment instanceof m.Equipment ) );
  }

  // Superconstrutor
  m.GameAction.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionTransfer.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionTransfer );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-transfer';

    /// Palcos do fluxo
    action.targetStages = [ m.RedeploymentPeriod ];

    /// Identifica nome da superação
    action.superActionName = 'action-move';

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var { trigger } = this;

      // Adiciona esta ação ao arranjo de ações atuais
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      let equipmentBar = new m.RemovableBar( {
        name: this.name,
        barText: 'Escolhe o equipamento alvo, com um duplo clique.',
        cancelAction: this.dispose.bind( this )
      } );

      // Interrompe execução da função para seleção de seu equipamento
      let target = this.target = yield;

      // Remove barra sobre escolha do equipamento
      equipmentBar.remove();

      // Monta barra sobre notificação de seleção de novo dono do equipamento
      let ownerBar = new m.RemovableBar( {
        name: this.name,
        barText: 'Escolhe o novo dono do equipamento alvo, com um duplo clique.',
        cancelAction: this.dispose.bind( this )
      } );

      // Interrompe execução da função para seleção de seu novo dono
      yield;

      // Comete ação
      return this.commit();
    }

    /// Valida alvos da ação
    action.validateTarget = function ( target ) {
      // Delega validação em função do alvo a ser definido
      return !this.target ? this.validateEquipment( target ) : this.validateOwner( target );
    }

    /// Valida equipamento da ação
    action.validateEquipment = function ( target ) {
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
      if( target.activity != 'active' )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve estar ativo.', 'warning', 'lowered' ) :
          false;

      // Validação do dono
      if( !this.trigger.getAllAttachments( 'external' ).includes( target ) )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve ser um pertence de acionante.', 'warning', 'lowered' ) :
          false;

      // Prossegue com execução da ação
      return this.currentExecution.next( target );
    }

    /// Valida dono da ação, e seu vinculante, se diferente
    action.validateOwner = function ( target ) {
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
      if( !( target instanceof m.Humanoid ) )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve ser um humanoide.', 'warning', 'lowered' ) :
          false;

      // Validação da atividade
      if( target.activity != 'active' )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve estar ativo.', 'warning', 'lowered' ) :
          false;

      // Validação da localização
      if( !this.trigger.slot.environment.grids[ triggerOwner.parity ].cards.includes( target ) )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O alvo deve estar em tua grade do campo.', 'warning', 'lowered' ) :
          false;

      // Para caso o alvo do equipamento seja um humanoide
      if( this.target.content.typeset.attachability == m.Humanoid ) {
        // Validação da distinção de alvo
        if( this.trigger == target )
          return m.app.isVerbose ?
            m.noticeBar.show( 'O alvo não deve ser o acionante.', 'warning', 'lowered' ) :
            false;

        // Tenta equipar alvo a novo dono, e, havendo sucesso, prossegue com execução da ação
        return this.target.activate( target ) ? this.currentExecution.next( target ) : false;
      }

      // Captura vinculados que podem ser o vinculante do equipamento alvo
      let validAttachers = target.getValidAttachments( this.target.content.effects.validateAttacher );

      // Validação de vinculantes válidos para o alvo
      if( !validAttachers.length )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O humanoide alvo não tem vinculantes possíveis para o equipamento alvo.', 'warning', 'lowered' ) :
          false;

      // Caso haja apenas 1 vinculante válido, tenta vincular a ele equipamento alvo, e, havendo sucesso, prossegue com execução da ação
      if( validAttachers.length == 1 ) return this.target.activate( validAttachers[ 0 ] ) ? this.currentExecution.next( target ) : false;

      // Inseri modal de seleção do vinculante para o equipamento alvo
      return new m.SelectModal( {
        text: 'Seleciona o vinculante para o equipamento alvo.',
        inputsArray: validAttachers.map( function ( attacher ) {
          return {
            text: `${attacher.content.title} (${attacher.isEmbedded ? 'Embutido' : 'Em ' + attacher.slot.name.slice( attacher.slot.name.indexOf( '-' ) + 1 )})`,
            action: function () {
              // Tenta vincular equipamento ao vinculante escolhido, e, caso isso não tenha sido possível, emite som de ação negada
              if( !action.target.activate( attacher ) ) return m.assets.audios.soundEffects[ 'click-deny' ].play();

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
  ActionTransfer.controlAvailability = function ( eventData = {} ) {
    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-transfer' );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Humanoid );
      m.oAssert( !card.isToken );
      m.oAssert( !eventCategory || eventCategory == 'attachability-change' );
    }

    // Para caso carta tenha ao menos 1 equipamento externo lhe vinculado
    if( card.getAllAttachments( 'external' ).some( attachment => attachment instanceof m.Equipment ) ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionTransfer( { trigger: card } ) );
    }
    // Do contrário
    else {
      // Remove ação, caso ela exista no arranjo de ações da carta
      if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
    }
  }
}

/// Propriedades do protótipo
ActionTransfer.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionTransfer }
} );
