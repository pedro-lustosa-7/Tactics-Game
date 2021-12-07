// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ConfirmationModal = function ( config = {} ) {
  // Iniciação de propriedades
  ConfirmationModal.init( this );

  // Identificadores
  var { acceptAction, declineAction, margin: modalMargin = 12 } = config,
      { acceptButton, declineButton } = this.content.inputsSet;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( [ acceptAction, declineAction ].some( action => action ) );
    m.oAssert( [ acceptAction, declineAction ].every( action => !action || typeof action == 'function' ) );
  }

  // Superconstrutor
  m.GameModal.call( this, config );

  // Configurações pós-superconstrutor

  /// Botão de aceitação
  configAcceptButton: {
    // Posicionamento horizontal
    acceptButton.x = modalMargin;

    // Eventos

    /// Emissão do som de confirmação
    acceptButton.addListener( 'click', () => m.assets.audios.soundEffects[ 'click-next' ].play() );

    /// Ação do botão, se aplicável
    if( acceptAction ) acceptButton.addListener( 'click', acceptAction );
  }

  /// Botão de recusa
  configDeclineButton: {
    // Posicionamento horizontal
    declineButton.x = this.width - declineButton.width - modalMargin;

    // Eventos

    /// Emissão do som de recusa
    declineButton.addListener( 'click', () => m.assets.audios.soundEffects[ 'click-previous' ].play() );

    /// Ação do botão, se aplicável
    if( declineAction ) declineButton.addListener( 'click', declineAction );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ConfirmationModal.init = function ( confirmationModal ) {
    // Chama 'init' ascendente
    m.GameModal.init( confirmationModal );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( confirmationModal instanceof ConfirmationModal );

    // Atribuição de propriedades iniciais

    /// Nome
    confirmationModal.name = 'confirmation-modal';

    // Atribuição de propriedades de 'content.inputsSet'
    let inputsSet = confirmationModal.content.inputsSet;

    /// Botão de aceitação
    inputsSet.acceptButton = inputsSet.buildButton( 'Sim', m.data.colors.darkGreen );

    /// Botão de recusa
    inputsSet.declineButton = inputsSet.buildButton( 'Não', m.data.colors.darkRed );
  }
}

/// Propriedades do protótipo
ConfirmationModal.prototype = Object.create( m.GameModal.prototype, {
  // Construtor
  constructor: { value: ConfirmationModal }
} );
