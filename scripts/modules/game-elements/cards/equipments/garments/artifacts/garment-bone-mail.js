// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GarmentBoneMail = function ( config = {} ) {
  // Iniciação de propriedades
  GarmentBoneMail.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset }, content: { stats } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-bone-mail`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  // Superconstrutor
  m.Garment.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GarmentBoneMail.init = function ( garment ) {
    // Chama 'init' ascendente
    m.Garment.init( garment );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( garment instanceof GarmentBoneMail );

    // Atribuição de propriedades de 'content'
    let content = garment.content;

    /// Título
    content.title = 'Malha de Ossos';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Devido à facilidade que têm em conservar vitalidade, os ossos de malhas costumam ser encantados de modo a capturarem parte da energia vital dispersa com a morte, para então a liberarem enquanto éter.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'medium';

    /// Categoria
    typeset.grade = 'artifact';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Cobertura
      coverage: 6,
      // Condutividade
      conductivity: 1,
      // Resistências
      resistances: {
        // Físicas
        concussion: 1, pierce: 0, slash: 3,
        // Elementais
        fire: 0, shock: 0, mana: 0,
        // Astrais
        ether: 1
      }
    }

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Em pós-combates, vinculante e os em sua casa sofrem 1 ataque de 5 pontos e 1 ponto de dano de éter. A esse dano é, até o total de 5 pontos, adicionado 1 ponto por ente de baralho que for afastado enquanto este traje estiver em uso.\n\n' +
      'O dano do ataque deste traje: volta a ser de 1 ponto, caso o traje seja inativado; quando maior que 1, em pré-combates é reduzido em 1 ponto.';
  }

  // Ordem inicial das variações desta carta na grade
  GarmentBoneMail.gridOrder = m.data.cards.equipments.push( GarmentBoneMail ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
GarmentBoneMail.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: GarmentBoneMail }
} );
