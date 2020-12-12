/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Arquivos de imagens
export var assets = {
  spriteSheets: [
    { name: 'sprite-sheet-01', type: 'image', src: 'sprite-sheet-01.png' }
  ]
}

// Imagem da tela de abertura
export var openingBackground = ( texture ) => openingBackground = texture.createSpriteFromName( 'opening-background' );

/*** Funções ***/

// Define caminho base das imagens
export function init() {
  // Endereço base
  me.loader.setBaseURL( 'image', m.data.game.url + 'assets/images/sprite-sheets/' );
}

// Atribui valores a identificadores de imagens funcionais
export function assignValues() {
  var spriteSheet = new me.video.renderer.Texture( me.loader.getJSON( 'sprite-sheet-01' ) );
  openingBackground( spriteSheet );
}
