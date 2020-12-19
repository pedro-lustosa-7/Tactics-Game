/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Base
export const assets = {};

// Propriedades iniciais
Object.defineProperties( assets, {
  // Atlas de texturas
  textureAtlases: {
    value: ( function() {
      var textureAtlases = [];
      for( let i = 1, textureAtlas = {}; i <= 1; i++ ) {
        textureAtlas.name = `sprite-sheet-${i}`;
        textureAtlas.url = m.uri.game.textureAtlases + textureAtlas.name + '.json';
        textureAtlas.onComplete = setSprites;
        textureAtlases.push( textureAtlas );
      }
      return textureAtlases;
    } )(),
    enumerable: true
  },
  // Sprites
  sprites: {
    value: [], enumerable: true
  }
} );

/*** Funções ***/

// Definição de sprites
function setSprites( resource ) {
  var textures = resource.textures;

  for( let texture in textures ) {
    let sprite = new PIXI.Sprite( textures[texture] );
    sprite.name = texture;
    assets.sprites.push( sprite );
  }
}
