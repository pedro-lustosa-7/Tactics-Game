// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Orc = function ( config = {} ) {
  // Identificadores
  var { content, content: { typeset, typeset: { role, experience }, stats, stats: { attributes, combativeness } } } = this;

  // Superconstrutor
  m.Humanoid.call( this, config );

  // Configurações pós-superconstrutor

  /// Para humanoides de nível 2, ajusta atributos por cargo
  if( experience.level == 2 ) {
    // Para combatentes próximos, pequeno aumento da agilidade e grande redução da vontade
    if( role.type == 'melee' ) attributes.increase( 1, 'agility' ).decrease( 2, 'will' )

    // Para combatentes distantes, pequena redução da agilidade e vontade
    else if( role.type == 'ranged' ) attributes.decrease( 1, 'agility' ).decrease( 1, 'will' )

    // Para combatentes mágicos, grande redução do vigor e agilidade e pequeno aumento da vontade
    else if( role.type == 'magical' ) attributes.decrease( 2, 'stamina' ).decrease( 2, 'agility' ).increase( 1, 'will' );
  }

  /// Define valores originais dos atributos
  Object.oAssignByCopy( attributes.base, attributes.current );

  /// Ajusta habilidades de luta
  for( let weapon of [ 'mace', 'axe' ] ) combativeness.fighting.increase( 1, weapon, true );

  // Eventos

  /// Para aplicar efeito da característica 'ragingSurge'
  m.events.damageChangeEnd.suffer.add( this, eventData => ( this.ragingSurgeExecution = Orc.triggerRagingSurge( eventData ) ).next() );

  /// Para aplicar efeito da característica 'powerfulShots'
  m.events.cardUseEnd.useInOut.add( this, Orc.triggerPowerfulShots, { context: Orc } );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Orc.init = function ( orc ) {
    // Chama 'init' ascendente
    m.Humanoid.init( orc );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( orc instanceof Orc );

    // Atribuição de propriedades iniciais

    /// Execução atual de 'Orc.triggerRagingSurge' tendo como alvo orque atual
    orc.ragingSurgeExecution = null;

    // Atribuição de propriedades de 'content.typeset'
    let typeset = orc.content.typeset;

    /// Raça
    typeset.race = 'orc';

    /// Tamanho
    typeset.size = 'medium';

    // Atribuição de propriedades de 'content.traits'
    let traits = orc.content.traits;

    /// Inserção inicial das características
    Object.assign( traits, {
      // Adrenalina Feroz – Implementado via método local 'triggerRagingSurge'
      fierceAdrenaline: {
        name: 'raging-surge'
      },
      // Disparos Poderosos – Implementado via método local 'triggerPowerfulShots'
      powerfulShots: {
       name: 'powerful-shots'
      }
    } );

    // Atribuição de propriedades de 'content.stats.attributes.current'
    let currentAttributes = orc.content.stats.attributes.current;

    /// Vida
    currentAttributes.health = 42;

    /// Iniciativa
    currentAttributes.initiative = 7;

    /// Vigor
    currentAttributes.stamina = 6;

    /// Agilidade
    currentAttributes.agility = 4;

    /// Vontade
    currentAttributes.will = 4;

    // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
    let currentNaturalManeuvers = orc.content.stats.effectivity.maneuvers.natural.current;

    /// Ataques
    currentNaturalManeuvers.attacks.push(
      new m.ManeuverUnarmed( {
        damage: { blunt: 3 },
        range: 'M2',
        source: orc
      } )
    );

    /// Defesas
    currentNaturalManeuvers.defenses.push( new m.ManeuverDodge( {
      source: orc
    } ) );
  }

  // Ativação do efeito da característica 'ragingSurge'
  Orc.triggerRagingSurge = function * ( eventData = {} ) {
    // Identificadores pré-validação
    var { eventCategory, eventType, eventTarget: orc, mainDamage, validDamages } = eventData;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( eventCategory == 'damage-change' && eventType == 'suffer' );
      m.oAssert( orc instanceof this );
      m.oAssert( mainDamage instanceof m.GameDamage );
      m.oAssert( validDamages.every( damage => damage instanceof m.GameDamage ) );
    }

    // Caso haja paradas na tela, aguarda suas conclusões antes de prosseguir execução da função
    while( m.GameMatch.getActiveBreaks().length )
      yield m.events.breakEnd.any.add( m.GameMatch.current, () => setTimeout( () => orc.ragingSurgeExecution.next() ), { once: true } );

    // Identificadores pós-validação
    var damagePoints = validDamages.reduce( ( accumulator, current ) => accumulator += current.totalPoints, 0 );

    // Não executa função caso pontos de dano infligidos tenham sido inferiores a 10
    if( damagePoints < 10 ) return;

    // Não executa função caso o orque não esteja ativo
    if( orc.activity != 'active' ) return;

    // Preparo e atribuição dos marcadores de condições
    setupMarkers: {
      // Identificadores
      let markersToGain = 0,
          maxMarkers = 5;

      // Para cada 2 pontos acima de 10, incrementa marcadores da condição a ser ganha
      for( let i = 12; i <= damagePoints && markersToGain < maxMarkers; i += 2 ) markersToGain++;

      // Encerra bloco caso não haja marcadores a serem adicionados
      if( !markersToGain ) break setupMarkers;

      // Captura eventuais marcadores de encorajado e enfurecido do orque
      let emboldenedMarkers = orc.conditions.find( condition => condition instanceof m.ConditionEmboldened )?.markers ?? 0,
          enragedMarkers = orc.conditions.find( condition => condition instanceof m.ConditionEnraged )?.markers ?? 0;

      // Encerra bloco caso marcadores de encorajado e enfurecido estejam ambos em sua quantidade máxima
      if( [ emboldenedMarkers, enragedMarkers ].every( markers => markers >= maxMarkers ) ) break setupMarkers;

      // Identificadores para a parada de destino
      let matchPlayers = [ 'odd', 'even' ].map( parity => m.GameMatch.current.players[ parity ] ),
          beingPlayer = ( orc.deck ?? orc.summoner.deck ).owner,
          damager = mainDamage.source instanceof m.Being ? mainDamage.source : mainDamage.source?.owner ?? null,
          player = matchPlayers.find( player => player != beingPlayer ),
          modalText = 'fate-break-raging-surge-' + (
            emboldenedMarkers >= maxMarkers ? 'gain-enraged' : enragedMarkers >= maxMarkers ? 'prevent-emboldened' : 'gain-enraged-prevent-emboldened'
          ),
          modalArguments = [ modalText, { orc: orc, markers: markersToGain } ];

      // Programa parada de destino para determinar condição a ser aplicada ou atualizada
      let targetCondition = yield m.GameMatch.programFateBreak( player, {
        name: `raging-surge-fata-break-${ orc.getMatchId() }`,
        playerBeing: damager,
        opponentBeing: orc,
        isContestable: true,
        successAction: () => orc.ragingSurgeExecution.next( new m.ConditionEnraged() ),
        failureAction: () => orc.ragingSurgeExecution.next( new m.ConditionEmboldened() ),
        playerModalArguments: modalArguments
      } );

      // Aplica ao orque condição alvo, ou a atualiza, quando já existente
      targetCondition.apply( orc, null, markersToGain );
    }

    // Preparo e iniciação do ataque livre
    setupFreeAttack: {
      // Identificadores
      let confirmModalArguments = [ 'confirm-free-attack-by-raging-surge-trait', { attacker: orc } ];

      // Programa ataque livre, quando aplicável
      return m.ActionAttack.programFreeAttack( orc, {
        name: `raging-surge-free-attack-${ orc.getMatchId() }`,
        finishAction: () => orc.ragingSurgeExecution = null,
        confirmModalArguments: confirmModalArguments
      } );
    }
  }

  // Ativação do efeito da característica 'powerfulShots'
  Orc.triggerPowerfulShots = function ( eventData = {} ) {
    // Identificadores
    var { eventCategory, eventType, eventTarget: orc, useTarget: item } = eventData;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( eventCategory == 'card-use' && [ 'use-in', 'use-out' ].includes( eventType ) );
      m.oAssert( orc instanceof this );
      m.oAssert( item instanceof m.Card );
    }

    // Não executa função caso alvo do uso não seja um arco
    if( !( item instanceof m.WeaponBow ) ) return;

    // Delega operação da característica em função de se arco foi usado ou desusado
    return eventType == 'use-in' ? increaseStats() : decreaseStats();

    // Aumenta estatísticas atinentes de manobra 'disparar'
    function increaseStats() {
      // Identificadores
      var shootAttack = item.content.stats.effectivity.current.attacks.find( attack => attack instanceof m.ManeuverShoot ),
          rangeExtension = shootAttack?.range.replace( /\D/g, '' );

      // Não executa função caso manobra 'disparar' não exista
      if( !shootAttack ) return;

      // Caso penetração seja menor que 10, aumenta-a em 1
      if( shootAttack.penetration < 10 ) shootAttack.applyModifier( 'penetration', 1, 'orc-powerful-shots' );

      // Caso extensão do alcance seja menor que 5, aumenta-a em 1
      if( rangeExtension < 5 ) shootAttack.applyModifier( 'range', 1, 'orc-powerful-shots' );
    }

    // Reduz estatísticas atinentes de manobra 'disparar'
    function decreaseStats() {
      // Identificadores
      var shootAttack = item.content.stats.effectivity.current.attacks.find( attack => attack instanceof m.ManeuverShoot );

      // Não executa função caso manobra 'disparar' não exista
      if( !shootAttack ) return;

      // Remove modificadores pertinentes, quando existentes
      for( let stat of [ 'penetration', 'range' ] ) shootAttack.dropModifier( stat, 'orc-powerful-shots' );
    }
  }
}

/// Propriedades do protótipo
Orc.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Orc }
} );
