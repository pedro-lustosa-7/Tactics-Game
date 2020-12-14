/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Endereço base de imagens
var baseDir = m.data.game.url + 'assets/images/sprite-sheets/';

// Arquivos de imagens
export var assets = {
  spriteSheets: [
    { name: 'sprite-sheet-01', type: 'image', src: baseDir + 'sprite-sheet-01.png' }
  ]
}

// Imagem da tela de abertura
export var openingBackground = ( texture ) => openingBackground = texture.createSpriteFromName( 'opening-background' );

/*** Funções ***/

// Atribui valores a identificadores funcionais de imagens
export function assignValues() {
  var spriteSheet = new me.video.renderer.Texture( me.loader.getJSON( 'sprite-sheet-01' ) );
  openingBackground( spriteSheet );
}
