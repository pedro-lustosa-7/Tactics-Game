// Módulos

/// Contedor de propriedades gerais do jogo
export { gameWindow } from './modules/windows/game-window.js';

/// Bibliotecas

//// The Wheel
import './libs/the-wheel/modules/oObject.js';
export { oAssert } from './libs/the-wheel/modules/oAssert.js';

/// Configurações
export { app } from './modules/config/app.js';
export { data } from './modules/config/data.js';
export { uri } from './modules/config/uri.js';
export { assets } from './modules/config/assets.js';

/// Telas
export { GameScreen } from './modules/windows/screens/game-screen.js';
export { loadingScreen } from './modules/windows/screens/loading-screen.js';
export { openingScreen } from './modules/windows/screens/opening-screen.js';
export { boardScreen } from './modules/windows/screens/board-screen.js';

/// Frames
export { GameFrame } from './modules/windows/frames/game-frame.js';

/// Elementos do jogo

//// Jogadores
export { Player } from './modules/game-elements/players/player.js';

//// Cartas
export { Card } from './modules/game-elements/cards/card.js';

///// Entes
export { Being } from './modules/game-elements/cards/beings/being.js';

////// Humanóides
export { Humanoid } from './modules/game-elements/cards/beings/humanoids/humanoid.js';

/////// Humanos
export { Human } from './modules/game-elements/cards/beings/humanoids/humans/human.js';

//////// Lutadores
export { HumanRookieSwordman } from './modules/game-elements/cards/beings/humanoids/humans/fighters/human-rookie-swordman.js';

//////// Canalizadores
export { HumanNoviceTheurgist } from './modules/game-elements/cards/beings/humanoids/humans/channelers/theurgists/human-novice-theurgist.js';
export { HumanDiscipleTheurgist } from './modules/game-elements/cards/beings/humanoids/humans/channelers/theurgists/human-disciple-theurgist.js';
export { HumanAdeptTheurgist } from './modules/game-elements/cards/beings/humanoids/humans/channelers/theurgists/human-adept-theurgist.js';
export { HumanMasterTheurgist } from './modules/game-elements/cards/beings/humanoids/humans/channelers/theurgists/human-master-theurgist.js';

export { HumanNoviceWarlock } from './modules/game-elements/cards/beings/humanoids/humans/channelers/warlocks/human-novice-warlock.js';
export { HumanDiscipleWarlock } from './modules/game-elements/cards/beings/humanoids/humans/channelers/warlocks/human-disciple-warlock.js';
export { HumanAdeptWarlock } from './modules/game-elements/cards/beings/humanoids/humans/channelers/warlocks/human-adept-warlock.js';
export { HumanMasterWarlock } from './modules/game-elements/cards/beings/humanoids/humans/channelers/warlocks/human-master-warlock.js';

export { HumanNoviceWizard } from './modules/game-elements/cards/beings/humanoids/humans/channelers/wizards/human-novice-wizard.js';
export { HumanDiscipleWizard } from './modules/game-elements/cards/beings/humanoids/humans/channelers/wizards/human-disciple-wizard.js';
export { HumanAdeptWizard } from './modules/game-elements/cards/beings/humanoids/humans/channelers/wizards/human-adept-wizard.js';
export { HumanMasterWizard } from './modules/game-elements/cards/beings/humanoids/humans/channelers/wizards/human-master-wizard.js';

export { HumanNoviceSorcerer } from './modules/game-elements/cards/beings/humanoids/humans/channelers/sorcerers/human-novice-sorcerer.js';
export { HumanDiscipleSorcerer } from './modules/game-elements/cards/beings/humanoids/humans/channelers/sorcerers/human-disciple-sorcerer.js';
export { HumanAdeptSorcerer } from './modules/game-elements/cards/beings/humanoids/humans/channelers/sorcerers/human-adept-sorcerer.js';
export { HumanMasterSorcerer } from './modules/game-elements/cards/beings/humanoids/humans/channelers/sorcerers/human-master-sorcerer.js';

/////// Orques
export { Orc } from './modules/game-elements/cards/beings/humanoids/orcs/orc.js';

//////// Canalizadores
export { OrcNoviceWarlock } from './modules/game-elements/cards/beings/humanoids/orcs/channelers/warlocks/orc-novice-warlock.js';
export { OrcDiscipleWarlock } from './modules/game-elements/cards/beings/humanoids/orcs/channelers/warlocks/orc-disciple-warlock.js';
export { OrcAdeptWarlock } from './modules/game-elements/cards/beings/humanoids/orcs/channelers/warlocks/orc-adept-warlock.js';
export { OrcMasterWarlock } from './modules/game-elements/cards/beings/humanoids/orcs/channelers/warlocks/orc-master-warlock.js';

export { OrcNoviceSorcerer } from './modules/game-elements/cards/beings/humanoids/orcs/channelers/sorcerers/orc-novice-sorcerer.js';
export { OrcDiscipleSorcerer } from './modules/game-elements/cards/beings/humanoids/orcs/channelers/sorcerers/orc-disciple-sorcerer.js';
export { OrcAdeptSorcerer } from './modules/game-elements/cards/beings/humanoids/orcs/channelers/sorcerers/orc-adept-sorcerer.js';
export { OrcMasterSorcerer } from './modules/game-elements/cards/beings/humanoids/orcs/channelers/sorcerers/orc-master-sorcerer.js';

/////// Elfos
export { Elf } from './modules/game-elements/cards/beings/humanoids/elfs/elf.js';

//////// Canalizadores
export { ElfNoviceTheurgist } from './modules/game-elements/cards/beings/humanoids/elfs/channelers/theurgists/elf-novice-theurgist.js';
export { ElfDiscipleTheurgist } from './modules/game-elements/cards/beings/humanoids/elfs/channelers/theurgists/elf-disciple-theurgist.js';
export { ElfAdeptTheurgist } from './modules/game-elements/cards/beings/humanoids/elfs/channelers/theurgists/elf-adept-theurgist.js';
export { ElfMasterTheurgist } from './modules/game-elements/cards/beings/humanoids/elfs/channelers/theurgists/elf-master-theurgist.js';

export { ElfNoviceWarlock } from './modules/game-elements/cards/beings/humanoids/elfs/channelers/warlocks/elf-novice-warlock.js';
export { ElfDiscipleWarlock } from './modules/game-elements/cards/beings/humanoids/elfs/channelers/warlocks/elf-disciple-warlock.js';
export { ElfAdeptWarlock } from './modules/game-elements/cards/beings/humanoids/elfs/channelers/warlocks/elf-adept-warlock.js';
export { ElfMasterWarlock } from './modules/game-elements/cards/beings/humanoids/elfs/channelers/warlocks/elf-master-warlock.js';

export { ElfNoviceWizard } from './modules/game-elements/cards/beings/humanoids/elfs/channelers/wizards/elf-novice-wizard.js';
export { ElfDiscipleWizard } from './modules/game-elements/cards/beings/humanoids/elfs/channelers/wizards/elf-disciple-wizard.js';
export { ElfAdeptWizard } from './modules/game-elements/cards/beings/humanoids/elfs/channelers/wizards/elf-adept-wizard.js';
export { ElfMasterWizard } from './modules/game-elements/cards/beings/humanoids/elfs/channelers/wizards/elf-master-wizard.js';

/////// Anões
export { Dwarf } from './modules/game-elements/cards/beings/humanoids/dwarfs/dwarf.js';

/////// Halfings
export { Halfing } from './modules/game-elements/cards/beings/humanoids/halfings/halfing.js';

//////// Canalizadores
export { HalfingNoviceTheurgist } from './modules/game-elements/cards/beings/humanoids/halfings/channelers/theurgists/halfing-novice-theurgist.js';
export { HalfingDiscipleTheurgist } from './modules/game-elements/cards/beings/humanoids/halfings/channelers/theurgists/halfing-disciple-theurgist.js';
export { HalfingAdeptTheurgist } from './modules/game-elements/cards/beings/humanoids/halfings/channelers/theurgists/halfing-adept-theurgist.js';
export { HalfingMasterTheurgist } from './modules/game-elements/cards/beings/humanoids/halfings/channelers/theurgists/halfing-master-theurgist.js';

export { HalfingNoviceSorcerer } from './modules/game-elements/cards/beings/humanoids/halfings/channelers/sorcerers/halfing-novice-sorcerer.js';
export { HalfingDiscipleSorcerer } from './modules/game-elements/cards/beings/humanoids/halfings/channelers/sorcerers/halfing-disciple-sorcerer.js';
export { HalfingAdeptSorcerer } from './modules/game-elements/cards/beings/humanoids/halfings/channelers/sorcerers/halfing-adept-sorcerer.js';
export { HalfingMasterSorcerer } from './modules/game-elements/cards/beings/humanoids/halfings/channelers/sorcerers/halfing-master-sorcerer.js';

/////// Gnomos
export { Gnome } from './modules/game-elements/cards/beings/humanoids/gnomes/gnome.js';

//////// Canalizadores
export { GnomeNoviceTheurgist } from './modules/game-elements/cards/beings/humanoids/gnomes/channelers/theurgists/gnome-novice-theurgist.js';
export { GnomeDiscipleTheurgist } from './modules/game-elements/cards/beings/humanoids/gnomes/channelers/theurgists/gnome-disciple-theurgist.js';
export { GnomeAdeptTheurgist } from './modules/game-elements/cards/beings/humanoids/gnomes/channelers/theurgists/gnome-adept-theurgist.js';
export { GnomeMasterTheurgist } from './modules/game-elements/cards/beings/humanoids/gnomes/channelers/theurgists/gnome-master-theurgist.js';

export { GnomeNoviceWarlock } from './modules/game-elements/cards/beings/humanoids/gnomes/channelers/warlocks/gnome-novice-warlock.js';
export { GnomeDiscipleWarlock } from './modules/game-elements/cards/beings/humanoids/gnomes/channelers/warlocks/gnome-disciple-warlock.js';
export { GnomeAdeptWarlock } from './modules/game-elements/cards/beings/humanoids/gnomes/channelers/warlocks/gnome-adept-warlock.js';
export { GnomeMasterWarlock } from './modules/game-elements/cards/beings/humanoids/gnomes/channelers/warlocks/gnome-master-warlock.js';

export { GnomeNoviceWizard } from './modules/game-elements/cards/beings/humanoids/gnomes/channelers/wizards/gnome-novice-wizard.js';
export { GnomeDiscipleWizard } from './modules/game-elements/cards/beings/humanoids/gnomes/channelers/wizards/gnome-disciple-wizard.js';
export { GnomeAdeptWizard } from './modules/game-elements/cards/beings/humanoids/gnomes/channelers/wizards/gnome-adept-wizard.js';
export { GnomeMasterWizard } from './modules/game-elements/cards/beings/humanoids/gnomes/channelers/wizards/gnome-master-wizard.js';

/////// Goblines
export { Goblin } from './modules/game-elements/cards/beings/humanoids/goblins/goblin.js';

//////// Canalizadores
export { GoblinNoviceSorcerer } from './modules/game-elements/cards/beings/humanoids/goblins/channelers/sorcerers/goblin-novice-sorcerer.js';
export { GoblinDiscipleSorcerer } from './modules/game-elements/cards/beings/humanoids/goblins/channelers/sorcerers/goblin-disciple-sorcerer.js';
export { GoblinAdeptSorcerer } from './modules/game-elements/cards/beings/humanoids/goblins/channelers/sorcerers/goblin-adept-sorcerer.js';
export { GoblinMasterSorcerer } from './modules/game-elements/cards/beings/humanoids/goblins/channelers/sorcerers/goblin-master-sorcerer.js';

/////// Ogros
export { Ogre } from './modules/game-elements/cards/beings/humanoids/ogres/ogre.js';

//////// Canalizadores
export { OgreNoviceWizard } from './modules/game-elements/cards/beings/humanoids/ogres/channelers/wizards/ogre-novice-wizard.js';
export { OgreDiscipleWizard } from './modules/game-elements/cards/beings/humanoids/ogres/channelers/wizards/ogre-disciple-wizard.js';
export { OgreAdeptWizard } from './modules/game-elements/cards/beings/humanoids/ogres/channelers/wizards/ogre-adept-wizard.js';
export { OgreMasterWizard } from './modules/game-elements/cards/beings/humanoids/ogres/channelers/wizards/ogre-master-wizard.js';

///// Equipamentos
export { Equipment } from './modules/game-elements/cards/equipments/equipment.js';

////// Armas
export { Weapon } from './modules/game-elements/cards/equipments/weapons/weapon.js';

/////// Gládios
export { Gladius } from './modules/game-elements/cards/equipments/weapons/gladius/gladius.js';
export { MundaneGladius } from './modules/game-elements/cards/equipments/weapons/gladius/mundanes/mundane-gladius.js';

/////// Alfanges
export { Falchion } from './modules/game-elements/cards/equipments/weapons/falchions/falchion.js';
export { MundaneFalchion } from './modules/game-elements/cards/equipments/weapons/falchions/mundanes/mundane-falchion.js';

/////// Espadas Bastardas
export { BastardSword } from './modules/game-elements/cards/equipments/weapons/bastard-swords/bastard-sword.js';
export { MundaneBastardSword } from './modules/game-elements/cards/equipments/weapons/bastard-swords/mundanes/mundane-bastard-sword.js';

/////// Montantes
export { Longsword } from './modules/game-elements/cards/equipments/weapons/longswords/longsword.js';
export { MundaneLongsword } from './modules/game-elements/cards/equipments/weapons/longswords/mundanes/mundane-longsword.js';

/////// Porretes
export { Club } from './modules/game-elements/cards/equipments/weapons/clubs/club.js';
export { MundaneClub } from './modules/game-elements/cards/equipments/weapons/clubs/mundanes/mundane-club.js';
export { MundaneSpikedClub } from './modules/game-elements/cards/equipments/weapons/clubs/mundanes/mundane-spiked-club.js';

/////// Maças Flangeadas
export { FlangedMace } from './modules/game-elements/cards/equipments/weapons/flanged-maces/flanged-mace.js';
export { MundaneFlangedMace } from './modules/game-elements/cards/equipments/weapons/flanged-maces/mundanes/mundane-flanged-mace.js';

/////// Martelos de Guerra
export { WarHammer } from './modules/game-elements/cards/equipments/weapons/war-hammers/war-hammer.js';
export { MundaneWarHammer } from './modules/game-elements/cards/equipments/weapons/war-hammers/mundanes/mundane-war-hammer.js';

/////// Gadas
export { Gada } from './modules/game-elements/cards/equipments/weapons/gadas/gada.js';
export { MundaneGada } from './modules/game-elements/cards/equipments/weapons/gadas/mundanes/mundane-gada.js';

/////// Manguais
export { Flail } from './modules/game-elements/cards/equipments/weapons/flais/flail.js';
export { MundaneFlail } from './modules/game-elements/cards/equipments/weapons/flais/mundanes/mundane-flail.js';

/////// Machados de Guerra
export { BattleAxe } from './modules/game-elements/cards/equipments/weapons/battle-axes/battle-axe.js';
export { MundaneBattleAxe } from './modules/game-elements/cards/equipments/weapons/battle-axes/mundanes/mundane-battle-axe.js';

/////// Bardiches
export { Bardiche } from './modules/game-elements/cards/equipments/weapons/bardiches/bardiche.js';
export { MundaneBardiche } from './modules/game-elements/cards/equipments/weapons/bardiches/mundanes/mundane-bardiche.js';

/////// Achas
export { Pollaxe } from './modules/game-elements/cards/equipments/weapons/pollaxes/pollaxe.js';
export { MundanePollaxe } from './modules/game-elements/cards/equipments/weapons/pollaxes/mundanes/mundane-pollaxe.js';

/////// Lanças
export { Spear } from './modules/game-elements/cards/equipments/weapons/spears/spear.js';
export { MundaneSpear } from './modules/game-elements/cards/equipments/weapons/spears/mundanes/mundane-spear.js';

/////// Ranseurs
export { Ranseur } from './modules/game-elements/cards/equipments/weapons/ranseurs/ranseur.js';
export { MundaneRanseur } from './modules/game-elements/cards/equipments/weapons/ranseurs/mundanes/mundane-ranseur.js';

/////// Alabardas
export { Halberd } from './modules/game-elements/cards/equipments/weapons/halberds/halberd.js';
export { MundaneHalberd } from './modules/game-elements/cards/equipments/weapons/halberds/mundanes/mundane-halberd.js';

/////// Piques
export { Pike } from './modules/game-elements/cards/equipments/weapons/pikes/pike.js';
export { MundanePike } from './modules/game-elements/cards/equipments/weapons/pikes/mundanes/mundane-pike.js';

/////// Broquéis
export { Buckler } from './modules/game-elements/cards/equipments/weapons/bucklers/buckler.js';
export { MundaneBuckler } from './modules/game-elements/cards/equipments/weapons/bucklers/mundanes/mundane-buckler.js';

/////// Rodelas
export { Rondache } from './modules/game-elements/cards/equipments/weapons/rondaches/rondache.js';
export { MundaneRondache } from './modules/game-elements/cards/equipments/weapons/rondaches/mundanes/mundane-rondache.js';

/////// Escutuns
export { Scutum } from './modules/game-elements/cards/equipments/weapons/scutums/scutum.js';
export { MundaneScutum } from './modules/game-elements/cards/equipments/weapons/scutums/mundanes/mundane-scutum.js';

/////// Áspides
export { Aspis } from './modules/game-elements/cards/equipments/weapons/aspis/aspis.js';
export { MundaneAspis } from './modules/game-elements/cards/equipments/weapons/aspis/mundanes/mundane-aspis.js';

//// Lugares
export { CardGrid } from './modules/game-elements/places/card-grid.js';
export { CardSlot } from './modules/game-elements/places/card-slot.js';

///// Ambientes
export { Environment } from './modules/game-elements/places/environments/environment.js';
export { Field } from './modules/game-elements/places/environments/field.js';
export { Pool } from './modules/game-elements/places/environments/pool.js';
export { Table } from './modules/game-elements/places/environments/table.js';
export { Reserve } from './modules/game-elements/places/environments/reserve.js';

//// Misturas

///// Propriedades
export { attributes } from './modules/game-elements/mixins/properties/attributes.js';
export { attacher } from './modules/game-elements/mixins/properties/attacher.js';

///// Cargos
export { fighter } from './modules/game-elements/mixins/roles/fighter.js';
export { channeler } from './modules/game-elements/mixins/roles/channeler.js';
