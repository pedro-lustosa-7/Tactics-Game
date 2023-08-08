// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionIntercept = function ( config = {} ) {
  // Iniciação de propriedades
  ActionIntercept.init( this );

  // Identificadores
  var { committer } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( committer instanceof m.PhysicalBeing );
    m.oAssert( committer.activity == 'active' );
    m.oAssert( [ 'prepared', 'exhausted' ].includes( committer.readiness.status ) );
    m.oAssert( committer.slot.name.replace( /^.+-/, '' )[ 0 ] == 'B' );
    m.oAssert( m.GameAction.currents.some( action => action instanceof m.ActionEngage ) );
  }

  // Superconstrutor
  m.GameAction.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionIntercept.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionIntercept );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-intercept';

    /// Estágios em que ação pode ser acionada
    action.targetStages = [ m.CombatPeriod ];

    /// Componentes a serem animados pela ação
    action.animationTargets = [];

    /// Arranjo de casas válidas para a ação
    action.validSlots = [];

    /// Ente alvo da interceptação
    action.interceptedBeing = null;

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var { committer } = this;

      // Adiciona esta ação ao arranjo de ações em andamento
      m.GameAction.currents.unshift( this );

      // Se ainda não definido, define o alvo da ação, segundo quantidade de casas válidas
      this.target ??= this.validSlots.length == 1 ? this.validSlots[ 0 ] : yield this.selectTarget( 'choose-target-card-slot' );

      // Define o ente alvo da interceptação como o do oponente engajando em alvo
      this.interceptedBeing = m.GameAction.currents.find( action =>
        action instanceof m.ActionEngage && action.target == this.target && action.committer.getRelationships().owner != committer.getRelationships().owner
      ).committer;

      // Aciona ação
      return this.commit();
    }

    /// Valida alvo da ação
    action.validateTarget = function ( target ) {
      // Identificadores
      var committerOwner = this.committer.getRelationships().owner;

      // Validação do componente
      if( target instanceof m.Card )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-card-slot' ) );

      // Validação do tipo de casa
      if( !( target instanceof m.EngagementZone ) )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-engagement-zone' ) );

      // Validação da ocupação
      if( target.cards.length )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-empty-engagement-zone' ) );

      // Validação da inclusão em arranjo de alvos válidos
      if( !this.validSlots.includes( target ) )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'invalid-target' ) );

      // Prossegue com execução da ação
      return this.currentExecution.next( target );
    }

    /// Operação a ser executada quando ação terminar sua conclusão
    action.finishExecution = function ( eventData = {} ) {
      // Identificadores
      var { actionCommitter: committer, actionTarget: target } = eventData;

      // Posiciona acionante em casa alvo
      target.environment.put( committer, target.name );

      // Progride para conclusão da ação engajar do ente interceptado
      m.GameAction.currents.find( action => action instanceof m.ActionEngage && action.committer == this.interceptedBeing ).currentExecution.next();
    }

    /// Limpa dados relativos à ação
    action.clearData = function () {
      // Limpa arranjo de casas válidas
      while( this.validSlots.length ) this.validSlots.shift();

      // Nulifica ente interceptado
      this.interceptedBeing = null;
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de acionamento
    commitment.type = 'free';
  }

  // Controla disponibilidade de ação para a carta alvo
  ActionIntercept.controlAvailability = function ( eventData = {} ) {
    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-intercept' );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.PhysicalBeing );
      m.oAssert( [ 'prepared', 'exhausted' ].includes( card.readiness.status ) );
      m.oAssert( !eventCategory || [ 'card-activity', 'field-slot-card-change' ].includes( eventCategory ) );
    }

    // Bloco para melhor separar em etapas validação da habilitação da ação
    controlValidation: {
      // Caso carta não esteja ativa, invalida habilitação da ação
      if( card.activity != 'active' ) break controlValidation;

      // Identifica se carta está na vanguarda
      let isInVanguard = card.slot instanceof m.FieldGridSlot && card.slot.name.replace( /^.+-/, '' )[ 0 ] == 'B';

      // Caso carta não esteja na vanguarda, invalida habilitação da ação
      if( !isInVanguard ) break controlValidation;

      // Identificadores relativos a ações 'engajar' em andamento
      let cardOwner = card.getRelationships().owner,
          engageActions = m.GameAction.currents.filter( action => action instanceof m.ActionEngage ),
          enemyEngagers = engageActions.map( action => action.committer ).filter( being => being.getRelationships().owner != cardOwner ),
          emptySlots = engageActions.filter( action => enemyEngagers.includes( action.committer ) && !action.target.length ).map( action => action.target );

      // Caso não haja zonas de engajamento vazias miradas pela ação 'engajar' de um ente adversário, invalida habilitação da ação
      if( !emptySlots.length ) break controlValidation;

      // Identificadores relativos às casas válidas para habilitação da ação
      let field = card.slot.environment,
          topParity = field.grids.odd.y < field.grids.even.y ? 'odd' : 'even',
          rowIndex = cardOwner.parity == topParity ? 1 : -1,
          adjacentSlots = [ card.slot.getSlotAt( rowIndex, -1 ), card.slot.getSlotAt( rowIndex, 1 ) ].filter( slot => slot ),
          adjacentTargetSlots = adjacentSlots.filter( slot => emptySlots.includes( slot ) );

      // Caso não haja casas válidas para ação 'interceptar', invalida habilitação da ação
      if( !adjacentTargetSlots.length ) break controlValidation;

      // Caso carta esteja vinculada a 'Aperto da Terra', invalida habilitação da ação
      if( card.getAllCardAttachments().some( attachment => attachment instanceof m.SpellEarthGrip && attachment.content.effects.isEnabled ) )
        break controlValidation;

      // Gera e captura ação 'interceptar' de carta, ou apenas a captura caso já exista
      let interceptAction = actionIndex == -1 ? new ActionIntercept( { committer: card } ) : card.actions[ actionIndex ];

      // Registra casas válidas para a ação
      for( let slot of adjacentTargetSlots )
        if( !interceptAction.validSlots.includes( slot ) ) interceptAction.validSlots.push( slot );

      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( interceptAction );

      // Encerra operação
      return;
    }

    // Remove ação, caso ela exista no arranjo de ações da carta
    if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
  }

  // Realiza verificações de disponibilidade de ação para suas cartas alvo
  ActionIntercept.checkAvailability = function ( engager ) {
    // Identificadores
    var engagerParity = engager.getRelationships().owner.parity,
        targetSkip = engagerParity == 'odd' ? 'skipOdd' : 'skipEven',
        targetCards = m.GameMatch.current.decks.getAllCards( { [ targetSkip ]: true, skipAssets: true, skipSideDeck: true } ).filter(
          being => being.listeners( 'field-slot-card-change-end-enter' ).some( listener => listener == this.controlAvailability )
        );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( engager instanceof m.PhysicalBeing );

    // Realiza o controle da ação para as cartas que a podem acionar
    for( let card of targetCards ) this.controlAvailability( { eventTarget: card } );
  }
}

/// Propriedades do protótipo
ActionIntercept.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionIntercept }
} );

/// Inclusão de ação no arranjo de ações
m.data.actions.push( ActionIntercept );
