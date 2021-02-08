// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const CardSlot = function ( config ) {
  // Identificadores
  var [ name, owner, environment = m.Field, style = 'hide' ] = [ config.name, config.owner, config.environment, config.style ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( name );
    m.oAssert( owner instanceof m.Player );
  }

  // Superconstrutor
  PIXI.Graphics.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome, dono
  for( let configName of [ 'name', 'owner' ] ) this[ configName ] = config[ configName ];

  /// Paridade
  this.parity = owner.parity;

  // Largura, altura
  this.width = environment.slotWidth;
  this.height = environment.slotHeight;

  /// Plano de fundo
  this.background = this.background();
  for( let size of [ 'width', 'height' ] ) this.background[ size ] = this[ size ];

  /// Aparência
  this[ style ]();

  /// Vinculatividade
  if( environment == m.Field ) Object.oAssign( this, m.attacher );
}

/// Propriedades do protótipo
CardSlot.prototype = Object.create( PIXI.Graphics.prototype, {
  // Construtor
  constructor: {
    value: CardSlot
  },
  // Nome
  name: {
    value: '', writable: true, enumerable: true
  },
  // Dono
  owner: {
    value: '', writable: true, enumerable: true
  },
  // Paridade
  parity: {
    value: '', writable: true, enumerable: true
  },
  // Largura
  width: {
    value: 0, writable: true, enumerable: true
  },
  // Altura
  height: {
    value: 0, writable: true, enumerable: true
  },
  // Plano de fundo
  background: {
    value: () => new PIXI.Sprite( PIXI.utils.TextureCache[ 'cards-slot-body' ] ), writable: true, enumerable: true
  },
  // Equipa casa
  equip: {
    value: function ( equipment, attachmentType = 'external' ) {
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( equipment instanceof m.Implement );
        m.oAssert( this.owner == equipment.owner );
        m.oAssert( !equipment.isEmbedded );
        m.oAssert( attachmentType == 'external' );
      }

      // Apenas equipa vinculante se ele já não estiver com mesmo equipamento
      if( this.attachments[ attachmentType ].includes( equipment ) ) return false;

      // Validação da quantidade de equipamentos
      { let [ currentEquipments, maxEquipments ] = [ [], 1 ];

        // Captura apetrechos atualmente em alvo
        for( let attachmentType in this.attachments )
          currentEquipments = currentEquipments.concat( this.attachments[ attachmentType ].filter( attachment => attachment instanceof m.Implement ) );

        // Impede que equipamento seja equipado caso isso exceda quantidade máxima permitida em alvo
        if( currentEquipments.length >= maxEquipments ) return false;
      }

      // Inativa equipamento de vinculante atual, se existente
      if( equipment.attacher ) equipment.inactivate();

      // Vincula equipamento a novo vinculante
      this.attach( equipment, attachmentType );

      // Retorna equipamento vinculado
      return equipment;
    },
    enumerable: true
  },
  // Desequipa casa
  unequip: {
    value: function ( equipment ) {
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( equipment instanceof m.Implement );
        m.oAssert( this.owner == equipment.owner );
        m.oAssert( !equipment.isEmbedded );
      }

      // Encerra função caso equipamento não esteja em vinculante alvo
      if( equipment.attacher != this ) return false;

      // Desusa equipamento
      equipment.disuse();

      // Desvincula equipamento
      this.detach( equipment );

      // Retorna equipamento desvinculado
      return equipment;
    },
    enumerable: true
  },
  // Deixa casa sem aparência
  hide: {
    value: function () {
      this.lineStyle( 0 );
      this.drawRect( 0, 0, this.width, this.height );
      this.removeChild( this.background );
    },
    enumerable: true
  },
  // Deixa casa com aparência de estado inativo
  inactive: {
    value: function () {
      this.lineStyle( 1, m.data.colors.red[ 0 ], 1, 1 );
      this.drawRect( 0, 0, this.width, this.height );
      this.addChild( this.background );
    },
    enumerable: true
  },
  // Deixa casa com aparência de estado ativo
  active: {
    value: function () {
      this.lineStyle( 1, m.data.colors.green[ 0 ], 1, 1 );
      this.drawRect( 0, 0, this.width, this.height );
      this.addChild( this.background );
    },
    enumerable: true
  }
} );
