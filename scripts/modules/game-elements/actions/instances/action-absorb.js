// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionAbsorb = function ( config = {} ) {
  // Iniciação de propriedades
  ActionAbsorb.init( this );

  // Identificadores
  var { committer } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( committer instanceof m.Humanoid );
    m.oAssert( !committer.isToken );
    m.oAssert( committer.activity == 'active' );
  }

  // Superconstrutor
  m.GameAction.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionAbsorb.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionAbsorb );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-absorb';

    /// Estágios em que ação pode ser acionada
    action.targetStages = [ m.RedeploymentPeriod ];

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var { committer } = this,
          modal;

      // Adiciona esta ação ao arranjo de ações em andamento
      m.GameAction.currents.unshift( this );

      // Define alvo da ação como casa em que acionante está
      let target = this.target = committer.slot;

      // Inseri modal para definição da quantidade de mana a ser absorvido
      yield modal = new m.PromptModal( {
        name: 'mana-absorption-modal',
        text: m.languages.notices.getModalText( 'assign-mana-to-absorb' ),
        inputConfig: configManaAbsorptionModal.bind( this ),
        action: absorbMana.bind( this ),
        isToKeepAfterAction: true
      } ).insert();

      // Remove modal sobre mana a ser absorvido
      modal.remove();

      // Aciona ação
      return this.commit();

      // Absorve mana definido na modal
      function absorbMana () {
        // Identificadores
        var promptModal = m.app.pixi.stage.children.find( child => child.name == 'mana-absorption-modal' ),
            manaAbsorptionInput = promptModal?.content.inputsSet.textInput,
            { htmlInput } = manaAbsorptionInput ?? {},
            manaQuantity = Number( htmlInput.value ),
            committerMana = committer.content.stats?.combativeness?.channeling?.mana,
            inUseAbsorbItem = committer.getAllCardAttachments().find( attachment =>
              attachment.isInUse && [ m.ImplementRodOfAbsorption, m.ImplementEctoplasmUrn ].some(
                constructor => attachment instanceof constructor && attachment.maxAttachments.mana > attachment.attachments.mana
              )
            );

        // Validação
        if( m.app.isInDevelopment ) m.oAssert( 'value' in htmlInput );

        // Encerra função caso campo de inserção esteja inválido
        if( !manaAbsorptionInput.isValid ) return false;

        // Desvincula de casa alvo mana definido
        target.detach( manaQuantity, 'mana' );

        // Adiciona quantidade de mana definida ao eventual equipamento em uso de acionante, ou, em sua inexistência, ao mana de Metoth de acionante
        inUseAbsorbItem ? inUseAbsorbItem.attach( manaQuantity, 'mana' ) : committerMana.restore( manaQuantity, 'metoth' );

        // Prossegue com execução da ação
        return this.currentExecution.next();
      }

      // Configura mana a ser absorvido
      function configManaAbsorptionModal( targetModal, targetInput ) {
        // Identificadores
        var { htmlInput } = targetInput,
            committerMana = committer.content.stats?.combativeness?.channeling?.mana,
            inUseAbsorbItem = committer.getAllCardAttachments().find( attachment =>
              attachment.isInUse && [ m.ImplementRodOfAbsorption, m.ImplementEctoplasmUrn ].some(
                constructor => attachment instanceof constructor && attachment.maxAttachments.mana > attachment.attachments.mana
              )
            ),
            maxMana = Math.min( target.attachments.mana, inUseAbsorbItem ?
              inUseAbsorbItem.maxAttachments.mana - inUseAbsorbItem.attachments.mana : committerMana.base.metoth - committerMana.current.metoth
            );

        // Validação
        if( m.app.isInDevelopment ) {
          m.oAssert( targetModal instanceof m.PromptModal );
          m.oAssert( targetInput instanceof PIXI.TextInput );
          m.oAssert( targetInput.name == 'mana-absorption-modal-input' );
        }

        // Configura propriedades do campo de inserção

        /// Texto de aviso
        targetInput.placeholder = m.languages.notices.getModalText( 'assign-mana-to-absorb-placeholder', { manaPoints: maxMana } );

        /// Quantidade máxima de caracteres
        targetInput.maxLength = 2;

        // Evento para limitar caracteres usáveis para dígitos
        targetInput.addListener( 'input', () => htmlInput.value = htmlInput.value.replace( /\D/g, '' ) );

        // Evento para definir validade do campo de inserção
        targetInput.addListener( 'input', () => targetInput.isValid = htmlInput.value > 0 && htmlInput.value <= maxMana );
      }
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de acionamento
    commitment.type = 'free';
  }

  // Controla disponibilidade de ação para a carta alvo
  ActionAbsorb.controlAvailability = function ( eventData = {} ) {
    // Não executa função caso esse construtor esteja no arranjo de ações acionadas da carta alvo
    if( eventData.eventTarget.actions.singleCommitments.includes( ActionAbsorb ) ) return;

    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-absorb' ),
        cardMana = card.content.stats?.combativeness?.channeling?.mana,
        slotMana = card.slot.attachments?.mana,
        inUseAbsorbItem = card.getAllCardAttachments().find( attachment =>
          attachment.isInUse && [ m.ImplementRodOfAbsorption, m.ImplementEctoplasmUrn ].some(
            constructor => attachment instanceof constructor && attachment.maxAttachments.mana > attachment.attachments.mana
          )
        );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Humanoid );
      m.oAssert( !card.isToken );
      m.oAssert( !eventCategory || [ 'card-activity', 'card-use', 'field-slot-card-change' ].includes( eventCategory ) );
    }

    // Para caso carta esteja ativa, sua casa tenha mana, e essa carta possa restaurar mana de Metoth ou use um equipamento que habilite ação 'Absorver'
    if( card.activity == 'active' && slotMana && ( cardMana?.base.metoth > cardMana?.current.metoth || inUseAbsorbItem ) ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionAbsorb( { committer: card } ) );
    }
    // Do contrário
    else {
      // Remove ação, caso ela exista no arranjo de ações da carta
      if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
    }
  }
}

/// Propriedades do protótipo
ActionAbsorb.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionAbsorb }
} );

/// Inclusão de ação no arranjo de ações
m.data.actions.push( ActionAbsorb );
