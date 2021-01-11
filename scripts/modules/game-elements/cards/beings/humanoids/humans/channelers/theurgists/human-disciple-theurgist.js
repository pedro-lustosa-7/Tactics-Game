// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanDiscipleTheurgist = function ( config ) {
  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.voth = +2;
    arcana.faoth = +2;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( HumanDiscipleTheurgist, m.Human, {
  // Nome
  name: {
    value: 'human-disciple-theurgist', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( HumanDiscipleTheurgist.prototype.content, {
  // Título
  title: {
    value: 'Teurgo Discípulo', enumerable: true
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
Object.defineProperties( HumanDiscipleTheurgist.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'theurgist', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( HumanDiscipleTheurgist.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'disciple', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( HumanDiscipleTheurgist.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
