/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Arquivos de imagens
export var assets = {
  backgrounds: [
    { name: 'opening-background', type: 'image', src: 'backgrounds/opening-background.jpg' }
  ]
}

// Imagem da tela de abertura
export var openingBackground;

/*** Funções ***/

// Define caminho base das imagens
export function init() {
  // Endereço base
  me.loader.setBaseURL( 'image', m.data.game.url + 'assets/images/' );

  // Imagens iniciadas com sucesso
  return true;
}

export function setObjects() {
  openingBackground = new me.Sprite( 0, 0,
    { image: me.loader.getImage( assets.backgrounds[0].name ), name: 'openingBackground', z: -1 }
  );
}
