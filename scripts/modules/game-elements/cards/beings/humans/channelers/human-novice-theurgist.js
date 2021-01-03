// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanNoviceTheurgist = function ( config ) {
  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let channeling = this.content.stats.combativeness.channeling;

    // De canalizador
    channeling.enoth += 1;
    channeling.voth += 2;
  }
};

/// Propriedades do protótipo
HumanNoviceTheurgist.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: {
    value: HumanNoviceTheurgist, enumerable: true
  },
  // Nome
  name: {
    value: 'human-novice-theurgist', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( HumanNoviceTheurgist.prototype.content, {
  // Título
  title: {
    value: 'Teurgo Noviço', enumerable: true
  },
  // Imagem
  image: {
    value: 'card-front', enumerable: true
  },
  // Epígrafe
  epigraph: {
    value: 'É comum humanos se reunirem em santuários para escutarem seus teurgos, que costumam ordenhá-los tal como um pastor ordenha seu rebanho.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( HumanNoviceTheurgist.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'theurgist', numerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( HumanNoviceTheurgist.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'novice', numerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( HumanNoviceTheurgist.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
