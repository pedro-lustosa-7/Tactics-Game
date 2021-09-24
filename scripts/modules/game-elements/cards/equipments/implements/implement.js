// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Implement = function ( config ) {
  // Identificadores
  var [ content, typeset ] = [ this.content, this.content.typeset ],
      sizeModifier = typeset.size == 'large' ? 3 : typeset.size == 'medium' ? 2 : 1;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( [ 'no-handed', 'one-handed', 'two-handed', 'multi-handed' ].includes( typeset.wielding ) );
    m.oAssert( typeset.usage != 'static' || typeset.wielding == 'no-handed' );
    m.oAssert( typeset.wielding == 'no-handed' || typeset.attachability == m.Humanoid );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Ordem da carta em grades
  this.gridOrder = this.constructor.gridOrder + sizeModifier - 1;

  // Superconstrutor
  m.Equipment.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Implement, {
  // Iniciação de propriedades
  init: {
    value: function ( implement ) {
      // Chama 'init' ascendente
      m.Equipment.init( implement );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( implement instanceof Implement );

      // Atribuição de propriedades iniciais

      /// Usa apetrecho
      implement.use = function() {
        // Identificadores
        var attacher = this.attacher,
            wielding = this.content.typeset.wielding;

        // Validação
        if( m.app.isInDevelopment ) m.oAssert( this.activity == 'active' );

        // Encerra função caso equipamento já esteja sendo usado
        if( this.isInUse ) return false;

        // Sinaliza início da mudança de uso
        m.events.cardUseStart.useIn.emit( this );

        // Propaga início de mudança de uso por vinculantes do alvo
        for( let eventTarget = this.attacher; eventTarget; eventTarget = eventTarget.attacher ) m.events.cardUseStart.useIn.emit( eventTarget, this );

        // Colocação do equipamento em mãos do vinculante, se aplicável
        if( wielding != 'no-handed' ) {
          // Identificadores
          let attacherEffectivity = this.attacher.content.stats.effectivity,
              rank = !attacherEffectivity.primary.source && attacherEffectivity.secondary.source ? 'primary' : 'secondary';

          // Adiciona equipamento a mãos do vinculante, ou encerra função caso isso não tenha sido possível
          if( !attacher.hands.put( this, rank ) ) return false;
        }

        // Identifica que equipamento está sendo usado
        this.isInUse = true;

        // Sinaliza fim da mudança de uso
        m.events.cardUseEnd.useIn.emit( this );

        // Propaga fim de mudança de uso por vinculantes do alvo
        for( let eventTarget = this.attacher; eventTarget; eventTarget = eventTarget.attacher ) m.events.cardUseEnd.useIn.emit( eventTarget, this );

        // Retorna equipamento
        return this;
      }

      /// Desusa apetrecho
      implement.disuse = function() {
        // Identificadores
        var attacher = this.attacher,
            wielding = this.content.typeset.wielding;

        // Sinaliza início da mudança de uso
        m.events.cardUseStart.useOut.emit( this );

        // Propaga início de mudança de uso por vinculantes do alvo
        for( let eventTarget = this.attacher; eventTarget; eventTarget = eventTarget.attacher ) m.events.cardUseStart.useOut.emit( eventTarget, this );

        // Remoção do equipamento de mãos do vinculante, se aplicável
        if( wielding != 'no-handed' ) {
          // Remove equipamento de mãos do vinculante, ou encerra função caso isso não tenha sido possível
          if( !attacher.hands.release( this ) ) return false;
        }

        // Identifica que equipamento não está mais sendo usado
        this.isInUse = false;

        // Sinaliza fim da mudança de uso
        m.events.cardUseEnd.useOut.emit( this );

        // Propaga fim de mudança de uso por vinculantes do alvo
        for( let eventTarget = this.attacher; eventTarget; eventTarget = eventTarget.attacher ) m.events.cardUseEnd.useOut.emit( eventTarget, this );

        // Retorna equipamento
        return this;
      }

      // Atribuição de propriedades de 'content.typeset'
      let typeset = implement.content.typeset;

      /// Equipagem
      typeset.equipage = 'implement';

      /// Empunhadura
      typeset.wielding = '';
    }
  }
} );

/// Propriedades do protótipo
Implement.prototype = Object.create( m.Equipment.prototype, {
  // Construtor
  constructor: { value: Implement }
} );
