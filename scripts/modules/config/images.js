/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Endereço base de imagens
var baseDir = m.data.game.url + 'assets/images/sprite-sheets/';

// Arquivos de imagens
export var assets = {
  spriteSheets: [
    { name: 'sprite-sheet-01', type: 'image', src: baseDir + 'sprite-sheet-01.png' }
  ],
  textures: []
}

/*** Funções ***/

// Carregamento das texturas
export function loadTextures() {
  for( let spriteSheet of assets.spriteSheets ) assets.textures.push( new me.video.renderer.Texture( me.loader.getJSON( spriteSheet.name ) ) );
}

// Definição do plano de fundo da tela inicial
export var setOpeningBackground = () => assets.textures[0].createSpriteFromName( 'opening-background' );
