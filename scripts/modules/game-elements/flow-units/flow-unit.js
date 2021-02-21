// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowUnit = function ( config ) {
  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( this.flowType );

  // Superconstrutor
  PIXI.utils.EventEmitter.call( this );

  // Definição de propriedades pós-superconstrutor

  /// Estágio ascendente
  this.parent = config?.parent || this.parent;
}

/// Propriedades do construtor
Object.defineProperties( FlowUnit, {
  // Iniciação de propriedades
  init: {
    value: function ( flowUnit ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( flowUnit instanceof FlowUnit );

      // Atribuição de propriedades iniciais

      /// Tipo de unidade do fluxo
      flowUnit.flowType = '';

      /// Estágio ascendente
      flowUnit.parent = null;

      /// Estágios descendentes
      flowUnit.children = [];

      /// Indica se estágio está atualmente ativo
      flowUnit.isActive = false;

      /// Ativa estágio
      flowUnit.start = function () {
        // Não executa função se estágio já estiver ativo
        if( this.isActive ) return false;

        // Apenas executa função se estágio não tiver ascendente, ou se este estiver ativo
        if( this.parent && !this.parent.isActive ) return false;

        // Ativa estágio
        this.isActive = true;

        // Sinaliza que estágio foi iniciado
        this.emit( `${ this.flowType }-start` );

        // Ativa primeiro de seus estágios descendentes, se aplicável
        if( this.children.length ) this.children.active = this.children[0].start();

        // Retorna estágio
        return this;
      }

      /// Avança estágio no fluxo, ativando seu próximo descendente
      flowUnit.progress = function () {
        // Apenas executa função se estágio estiver ativo
        if( !this.isActive ) return false;

        // Apenas executa função se estágio tiver estágios descendentes
        if( !this.children.length ) return false;

        // Encerra estágio descendente atualmente ativo
        this.children.active.end();

        // Atualiza estágio descendente atualmente ativo
        this.children.active = this.children[ this.children.indexOf( this.children.active ) + 1 ] || null;

        // Para caso não exista mais um estágio descendente ativo
        if( !this.children.active ) {
          // Desativa a si mesmo
          this.end();

          // Progride estágio ascendente, ou, caso ele não exista, retorna si mesmo
          return this.parent?.progress() || this;
        }

        // Inicia novo estágio descendente ativo
        this.children.active.start();

        // Sinaliza que estágio progrediu
        this.emit( `${ this.flowType }-progress` );

        // Retorna estágio
        return this;
      }

      /// Desativa estágio
      flowUnit.end = function () {
        // Apenas executa função se estágio estiver ativo
        if( !this.isActive ) return false;

        // Desativa seu estágio descendente ativo, se aplicável
        if( this.children.active ) {
          this.children.active.end();
          this.children.active = null;
        }

        // Desativa estágio
        this.isActive = false;

        // Sinaliza que estágio foi finalizado
        this.emit( `${ this.flowType }-end` );

        // Retorna estágio
        return this;
      }

      // Atribuição de propriedades de 'children'
      let children = flowUnit.children;

      /// Estágio descendente ativo
      children.active = null;
    }
  }
} );

/// Propriedades do protótipo
FlowUnit.prototype = Object.create( PIXI.utils.EventEmitter.prototype, {
  // Construtor
  constructor: { value: FlowUnit }
} );
