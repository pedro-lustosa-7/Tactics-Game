// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const CardSlot = function ( config = {} ) {
  // Iniciação de propriedades
  CardSlot.init( this );

  // Identificadores
  var { name, environment, owner, style } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( name );
    m.oAssert( [ m.Field, m.Table, m.Reserve ].some( constructor => environment instanceof constructor ) );
    m.oAssert( owner instanceof m.Player );
  }

  // Superconstrutor
  PIXI.Graphics.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome, ambiente, dono
  for( let configName of [ 'name', 'environment', 'owner' ] ) this[ configName ] = config[ configName ];

  /// Medidas
  [ this.width, this.height ] = [ environment.constructor.slotWidth, environment.constructor.slotHeight ];

  // Configurações da casa

  /// Plano de fundo

  //// Medidas
  for( let size of [ 'width', 'height' ] ) this.background[ size ] = this[ size ];

  //// Inserção
  this.addChild( this.background );

  /// Aparência
  style ? this.toStyle( style ) : this.hide();

  /// Para caso casa esteja no campo
  if( environment instanceof m.Field ) {
    // Vinculatividade
    Object.oAssignByCopy( this, m.attachable.call( this ) );

    // Interatividade
    this.interactive = true;

    // Evento para ser mirada
    this.addListener( 'dblclick', m.GameAction.selectTarget );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  CardSlot.init = function ( slot ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( slot instanceof CardSlot );

    // Atribuição de propriedades iniciais

    /// Nome
    slot.name = '';

    /// Ambiente
    slot.environment = null;

    /// Dono
    slot.owner = null;

    /// Plano de fundo
    slot.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'cards-slot-body' ] );

    /// Muda aparência da casa para que marque a atividade de sua carta
    slot.toStyle = function ( style ) {
      // Identificadores
      var borderSize = this.environment.constructor.slotBorderSize;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( [ 'inUse', 'active', 'suspended', 'withdrawn', 'ended', 'empty' ].includes( style ) );

      // Remoção de elementos

      /// Verso da carta de casa
      this.card?.removeChild( this.card.body.back );

      /// Bordas da casa
      this.clear();

      // Redefinição das bordas da casa e da face visível de sua carta
      switch( style ) {
        case 'inUse':
          this.lineStyle( borderSize, m.data.colors.green, 1, 1 );
          break;
        case 'active':
          this.lineStyle( borderSize, m.data.colors.blue, 1, 1 );
          break;
        case 'suspended':
          this.lineStyle( borderSize, m.data.colors.yellow, 1, 1 );
          break;
        case 'withdrawn':
          this.lineStyle( borderSize, m.data.colors.red, 1, 1 );
          break;
        case 'ended':
          this.card?.addChild( this.card.body.back ) ?? this.lineStyle( borderSize, m.data.colors.semiwhite1, 1, 1 );
          break;
        case 'empty':
          this.lineStyle( 1, m.data.colors.semiwhite1, 1, 1 );
      }

      // Renderização das bordas
      this.drawRect( 0, 0, this.width, this.height );

      // Revelação do plano de fundo
      this.background.visible = true;

      // Retorna casa
      return this;
    }

    /// Deixa casa sem aparência
    slot.hide = function () {
      // Remoção das bordas
      this.clear();

      // Ocultamento do plano de fundo
      this.background.visible = false;

      // Retorna casa
      return this;
    }
  }

  // Atualiza aparência de casa da carta
  CardSlot.updateSlotStyle = function ( eventData ) {
    // Identificadores
    var { eventTarget, eventCategory, eventType } = eventData;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( eventTarget instanceof m.Card );
      m.oAssert( eventTarget.activity == 'unlinked' || eventTarget.slot instanceof m.CardSlot );
      m.oAssert( [ 'card-activity', 'card-use' ].some( category => eventCategory == category ) );
    }

    // Filtra cartas alheias
    if( eventTarget.activity == 'unlinked' ) return;

    // Filtra entes ativos, visto que a aparência de suas casas já é definida na função de ocupação de casas do campo
    if( eventTarget instanceof m.Being && eventTarget.activity == 'active' ) return;

    // Delega mudança de estilo para casa em que carta está e segundo evento gerado
    return eventTarget.slot.toStyle( eventType == 'use-in' ? 'inUse' : eventTarget.activity );
  }
}

/// Propriedades do protótipo
CardSlot.prototype = Object.create( PIXI.Graphics.prototype, {
  // Construtor
  constructor: { value: CardSlot },
  // Largura
  width: {
    value: 0, writable: true, enumerable: true
  },
  // Altura
  height: {
    value: 0, writable: true, enumerable: true
  }
} );
