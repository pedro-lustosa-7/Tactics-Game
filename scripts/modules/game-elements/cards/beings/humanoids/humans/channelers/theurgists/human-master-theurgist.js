// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HumanMasterTheurgist = function ( config ) {
  // Superconstrutor
  m.Human.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ channeling, arcana ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.arcana ];

    // De canalizador
    arcana.enoth = +2;
    arcana.voth = +3;
    arcana.faoth = +3;

    channeling.init();
  }
};

/// Propriedades do protótipo
Object.oCreate( HumanMasterTheurgist, m.Human, {
  // Nome
  name: {
    value: 'human-master-theurgist', enumerable: true
  }
} );

// Propriedades de 'content'
Object.defineProperties( HumanMasterTheurgist.prototype.content, {
  // Título
  title: {
    value: 'Teurgo Mestre', enumerable: true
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
Object.defineProperties( HumanMasterTheurgist.prototype.content.typeset.role, {
  // Nome
  name: {
    value: 'theurgist', enumerable: true
  }
} );

/// Propriedades de 'content.typeset.experience'
Object.defineProperties( HumanMasterTheurgist.prototype.content.typeset.experience, {
  // Posição
  status: {
    value: 'master', enumerable: true
  }
} );

/// Propriedades de 'content.stats.combativeness'
Object.defineProperties( HumanMasterTheurgist.prototype.content.stats.combativeness, {
  // Habilidade de canalização
  channeling: {
    value: {}, enumerable: true
  }
} );
