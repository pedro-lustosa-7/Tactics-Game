// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanAdeptTheurgist = function ( config ) {
  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let channeling = this.content.stats.combativeness.channeling;

    // De canalizador
    channeling.enoth += 1;
    channeling.voth += 3;
    channeling.faoth += 2;
  }
};

/// Propriedades do protótipo
Object.oCreate( HumanAdeptTheurgist, m.Human, {
  // Nome
  name: {
    value: 'human-adept-theurgist', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( HumanAdeptTheurgist.prototype.content, {
  // Título
  title: {
    value: 'Teurgo Adepto', enumerable: true
  },
  // Imagem
  image: {
    value: 'card-front', enumerable: true
  },
  // Epígrafe
  epigraph: {
    value: 'Humanos tendem a se agrupar em templos para escutarem sermões de seus teurgos, que costumam os educar acerca de sua responsabilidade social e espiritual.',
    enumerable: true
  }
} );

/// Propriedades de 'content.typeset.role'
Object.defineProperties( HumanAdeptTheurgist.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'theurgist', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( HumanAdeptTheurgist.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'adept', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( HumanAdeptTheurgist.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
