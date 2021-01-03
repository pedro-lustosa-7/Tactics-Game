// Módulos

/// Bibliotecas

//// The Wheel
import './libs/the-wheel/modules/oObject.js';

/// Configurações
export { app } from './modules/config/app.js';
export { data } from './modules/config/data.js';
export { uri } from './modules/config/uri.js';
export { assets } from './modules/config/assets.js';
export { messages } from './modules/config/messages.js';

/// Janelas
export { gameWindow } from './modules/windows/game-window.js';

//// Telas
export { GameScreen } from './modules/windows/screens/game-screen.js';
export { loadingScreen } from './modules/windows/screens/loading-screen.js';
export { openingScreen } from './modules/windows/screens/opening-screen.js';
export { boardScreen } from './modules/windows/screens/board-screen.js';

//// Frames
export { GameFrame } from './modules/windows/frames/game-frame.js';

/// Elementos do jogo

//// Jogadores
export { Player } from './modules/game-elements/players/player.js';

//// Cartas
export { Card } from './modules/game-elements/cards/card.js';

///// Entes
export { Being } from './modules/game-elements/cards/beings/being.js';

////// Humanos
export { Human } from './modules/game-elements/cards/beings/humans/human.js';

/////// Lutadores
export { HumanRookieSwordman } from './modules/game-elements/cards/beings/humans/fighters/human-rookie-swordman.js';

/////// Canalizadores
export { HumanNoviceTheurgist } from './modules/game-elements/cards/beings/humans/channelers/human-novice-theurgist.js';

//// Lugares
export { Field } from './modules/game-elements/places/field.js';
export { Pool } from './modules/game-elements/places/pool.js';
export { Table } from './modules/game-elements/places/table.js';
export { Reserve } from './modules/game-elements/places/reserve.js';
export { CardGrid } from './modules/game-elements/places/card-grid.js';
export { CardSlot } from './modules/game-elements/places/card-slot.js';

//// Misturas

///// Cargos
export { fighter } from './modules/game-elements/mixins/roles/fighter.js';
export { channeler } from './modules/game-elements/mixins/roles/channeler.js';
