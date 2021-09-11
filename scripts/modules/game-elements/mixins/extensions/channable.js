// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const channable = {};

/// Propriedades iniciais
Object.defineProperties( channable, {
  // Canaliza magia
  channel: {
    value: function ( magic ) {
      // Identificadores
      var channeling = this.content.stats.combativeness.channeling,
          [ channelerPaths, channelerMana ] = [ channeling.paths, channeling.mana ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.activity == 'active' );
        m.oAssert( magic instanceof m.Magic );
      }

      // Não canaliza magia caso ela seja de outro canalizador
      if( magic.channeler && magic.channeler != this ) return false;

      // Não canaliza magia caso canalizador não tenha sua senda
      if( !channelerPaths[ magic.content.typeset.path ].skill ) return false;

      // Não canaliza magia caso canalizador não tenha o mana mínimo requerido
      if( channelerMana.current[ magic.content.typeset.path ] < magic.content.stats.current.manaCost.toChannel.min ) return false;

      // Ativa magia, caso ela ainda não o tenha sido
      if( magic.activity != 'active' ) magic.activate( this );

      // Usa magia
      return magic.use();
    },
    writable: true, enumerable: true
  }
} );
