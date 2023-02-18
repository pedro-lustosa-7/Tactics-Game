// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Tulpa = function ( config = {} ) {
  // Iniciação de propriedades
  Tulpa.init( this, config.summoner );

  // Identificadores
  var { summoner } = config,
      { attributes } = this.content.stats,
      postCombat = m.GameMatch.current.flow.round.getChild( 'post-combat-break-period' );

  // Superconstrutor
  m.AstralBeing.call( this, config );

  // Configurações pós-superconstrutor

  /// Definição dos valores originais dos atributos

  //// Energia
  attributes.base.energy = summoner.content.stats.combativeness.channeling.mana.base.metoth;

  //// Outros atributos
  for( let attribute of [ 'initiative', 'power', 'will' ] ) attributes.base[ attribute ] = attributes.current[ attribute ];

  // Eventos

  /// Para restaurar energia em pós-combates
  m.events.flowChangeEnd.finish.add( postCombat.getChild( 'being-block' ), () => attributes.restore( 2, 'energy' ) );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Tulpa.init = function ( astralBeing, summoner ) {
    // Chama 'init' ascendente
    m.AstralBeing.init( astralBeing, summoner );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( astralBeing instanceof Tulpa );
      m.oAssert( summoner.content.stats.combativeness.channeling.paths.metoth.skill );
    }

    // Atribuição de propriedades iniciais

    /// Nome
    astralBeing.name = 'tulpa';

    // Atribuição de propriedades de 'content'
    let content = astralBeing.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Raça
    typeset.race = 'tulpa';

    // Atribuição de propriedades de 'content.stats.attributes.current'
    let currentAttributes = content.stats.attributes.current;

    /// Energia
    currentAttributes.energy = 2;

    /// Vontade
    currentAttributes.will = 1;
  }

  // Ordem inicial das variações desta carta na grade
  Tulpa.gridOrder = m.data.cards.creatures.push( Tulpa ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
Tulpa.prototype = Object.create( m.AstralBeing.prototype, {
  // Construtor
  constructor: { value: Tulpa }
} );
