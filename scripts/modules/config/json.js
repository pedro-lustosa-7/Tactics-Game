/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Arquivos json
export var assets = {
  spriteSheets: [
    { name: 'sprite-sheet-01', type: 'json', src: 'sprite-sheets/sprite-sheet-01.json' }
  ],
}

/*** Funções ***/

// Define caminho base de arquivos json
export function init() {
  // Endereço base
  me.loader.setBaseURL( 'json', m.data.game.url + 'assets/json/' );
}
