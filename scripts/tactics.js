/*** Módulos ***/

import * as m from './modules.js';

/*** Função de Iniciação ***/

( function () {
  // Iniciação de recursos
  m.view.init();

  // Carregamento de recursos
  PIXI.Loader.shared.add( [ ...m.assets.textureAtlases ] ).load( function() {
    m.data.pixi.stage.addChild( m.assets.sprites.find( sprite => name = 'opening-background' ) );
  } );


  // Atribui valores a identificadores previamente declarados


  // Configurações dependentes do ambiente do código
  if( true ) window.pixi = m.data.pixi;
} )();
