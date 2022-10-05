// Módulos
import * as m from '../../../../modules.js';

( function () {
  // Apenas executa módulo caso sua língua seja a do jogo
  if( m.languages.current != 'en' ) return;

  // Identificadores
  const cards = m.languages.cards = {};

  // Propriedades iniciais
  defineProperties: {
    // Retorna dados de localização de carta passada
    cards.getData = function ( card ) {
      // Identificadores
      var cardData = {},
          getCardData = card.content.stats?.command ? getCommanderData :
                        card instanceof m.Humanoid ? getHumanoidData :
                        card instanceof m.Item ? getItemData :
                        card instanceof m.Spell ? getSpellData :
                        card.isToken ? getTokenData : null;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( card instanceof m.Card );

      // Popula dados da carta
      getCardData();

      // Retorna dados da carta
      return cardData;

      // Retorna dados de comandantes
      function getCommanderData() {
        // Identificadores
        var cardName = card.name.slice( card.name.search( '-' ) + 1 );

        // Define subtítulo da carta
        cardData.subtitle = m.languages.keywords.getRace( card.content.typeset.race );

        // Atribui à carta dados diversos em função de seu nome, sem o prefixo 'commander'
        Object.assign( cardData, ( function () {
          // Identificação da carta
          switch( cardName ) {
            case 'dummy-commander':
              return {
                title: 'Dummy Commander',
                epigraph:
                  'A commander for tests, visible only in the development version of this game.'
              };
            case 'gaspar':
              return {
                title: 'Gaspar',
                epigraph:
                  'In service of a human civilization, Gaspar is a general with an extensive experience. ' +
                  'Along with Balthasar – a champion of a dwarven clan – and Melchior – a wise elf channeler –, he was chosen to command a regiment resulting from a military alliance between an amalgamation of human, dwarven and elven nations.',
                effects:
                  'The inactivation of this commander does not defeat you as long as you have at least 1 level 4 troop.',
                creaturesConstraint:
                  'Requires ' + ( m.languages.keywords.getExperienceLevel( 4 ) + ' ' + m.languages.keywords.getRoleType( 'melee', { person: true } ) + ' ' +
                  m.languages.keywords.getRace( 'dwarf' ) + ' and ' + m.languages.keywords.getExperienceLevel( 4 ) + ' ' +
                  m.languages.keywords.getRoleType( 'magical', { person: true } ) + ' ' + m.languages.keywords.getRace( 'elf' ) ).toLowerCase() + '.'
              };
            case 'ixohch':
              return {
                title: 'Ixohch',
                epigraph:
                  'When [asleep/meditating], Ixohch, through what he credits as visions of Mllk – the local god of renovation –, sees a future in which all orcs, cornered by the urban folk\'s imperialism, have united to claim their lands and lives. ' +
                  'Years of professing such visions to his tribe have transitioned him from warrior to prophet.\n\n' +
                  'He, then, managed to enlist neighboring tribes for a march to the civilized lands, under an army dubbed The Great Horde.',
                effects:
                  'For each opponent\'s humanoid you remove, you gain 1 fate point: intransitive, if that humanoid is an orc, goblin or ogre; transitive, otherwise.\n\n' +
                  'Your offensive combat breaks have a static attack modifier equal to the difference between your and the opponent\'s current fate points.',
                creaturesConstraint:
                  'No ' + m.languages.keywords.getExperienceLevel( 4 ).toLowerCase() + ' creatures other than ' +
                  m.languages.keywords.getRace( 'orc', { plural: true } ).toLowerCase() + '.'
              };
            case 'nathera':
              return {
                title: 'Nathera',
                epigraph:
                  'Despite being vast as a great civilization, in the forest where Nathera lives, everything knows her. ' +
                  'Without a fixed settlement – but always in company of animals and followers –, she roams the elven communities there for longer than anyone can remember, with her youth magically preserved. Wherever she goes, she cures diseases, and proclaims that everyone in the forest belongs to a single community, which must fight against its deforestation by expansionist peoples.',
                effects:
                  'As soon as an opponent\'s being occupies an unoccupied engagement zone, this commander summons 1 bear to there.\n\n' +
                  'As soon as the opponent withdraws a troop of yours, this commander summons 1 swarm to a chosen engagement zone.\n\n' +
                  'In pre-combats, this commander summons 1 wolf to each engagement zone contested or controlled by you.',
              };
            case 'the-magnate':
              return {
                title: 'The Magnate',
                epigraph:
                  'The saying is that the Magnate was one of the first to boost trade relations between the surface and the underground, and from that he made his fortune. ' +
                  'Few know his name, but even fewer know another referred to as a magnate.\n\n' +
                  'Renowned as the richest dwarf who ever lived, the Magnate funds wars on a whim, and can hire waves of mercenaries in the blink of an eye.',
                effects:
                  'You cannot have a side deck.\n\n' +
                  'At the beginning of arrangements: this commander is placed in your reserve, irreversibly unlinked; you then define one of your beings as the new commander of your main deck for the current round.'
              };
            case 'dofro':
              return {
                title: 'Dofro',
                epigraph:
                  'Originally a shepherd, Dofro was driven to arms by a channeler who, posing as a traveler, had kidnapped him while visiting his town. ' +
                  'According to the channeler, the cosmic annals predestinate Dofro to destroy a relic that he will obtain through combat, or else an evil force will use it to conquer the world.\n\n' +
                  'Since then, Dofro managed to recruit some combatants for his cause, and, alert, trains for the day of the encounter with the relic.',
                effects:
                  'At the end of arrangements, you must swap your relic for a card from the opponent\'s main deck: other than [their commander/a relic]; whose price is not greater than the relic\'s price. ' +
                  'If no being from the relic\'s new deck has a size equal to it, the relic changes its size to that of its new commander.\n\n' +
                  'In battles, you defeat the opponent if the swapped relic is not active.',
                creaturesConstraint:
                  'No ' + ( m.languages.keywords.getRoleType( 'magical', { person: true } ) + ' ' +
                  m.languages.keywords.getRace( 'halfling', { plural: true } ) + '; requires ' + m.languages.keywords.getExperienceLevel( 4 ) + ' ' +
                  m.languages.keywords.getRoleType( 'magical', { person: true } ) ).toLowerCase() + '.'
              };
            case 'finnael':
              return {
                title: 'Finnael',
                epigraph:
                  'Finnael lives in a thriving civilization, whose settlements dot a mountain range with several deposits of precious minerals. ' +
                  'There, dwarves and gnomes coexist in an egalitarian and symbiotic way, in which the former are in charge of activities that demand rigor, and the latter, of those that demand inventiveness.\n\n' +
                  'In command of a frontier battalion, Finnael is responsible for repelling invaders who covet the riches of nearby settlements.',
                effects:
                  'In battles, you are defeated if you have no [dwarves/gnomes] active.'
              };
            case 'wimis':
              return {
                title: 'Wimis',
                epigraph:
                  'Raised in the pack of a ruthless despot, there Wimis feigned complete subservience to avoid torture and execution. ' +
                  'However, seeking a position of power, he made a pact with a demon, who then promised him the command of a more submissive people if he, when opportune, exterminated his pack.\n\n' +
                  'With that done, Wimis was guided to a slaver orc tribe, whose spirit guide had foretold the arrival of a venerable goblin warlock.',
                effects:
                  'Your level 1 humanoids to be withdrawn by the opponent are instead suspended, along with their belongings and restoring their stats to the base value.',
                creaturesConstraint:
                  'No ' + ( m.languages.keywords.getExperienceLevel( 1 ) + ' ' + m.languages.keywords.getRace( 'orc', { plural: true } ) +
                  '; no ' + m.languages.keywords.getExperienceLevel( 3 ) + ' creatures other than ' +
                  m.languages.keywords.getRace( 'orc', { plural: true } ) ).toLowerCase() + '.'
              };
            case 'gamomba':
              return {
                title: 'Gamomba',
                epigraph:
                  'Marginalized for wanting to become a warrior despite her sex, at a young age Gamomba left her ogre village in search of greater acceptance.\n\n' +
                  'Her wanderings ended when she found a home in a halfling village already used to sheltering goblin deserters from nearby packs. Over time, Gamomba became the main protector and matriarch of the village, and was there nicknamed Great Mother.',
                effects:
                  'The effect "Fighting Readiness" is applied to this commander in any engagement zone with any other troop of yours.\n\n' +
                  'As long as this commander occupies card slots with: halflings of yours, acts against her for which you can spend fate points use them automatically and for free; goblins of yours, her action "engage" has no flow cost, and can target any occupied engagement zone.'
              };
          }
        } )() );

        // Define designação completa da carta
        cardData.fullDesignation = cardData.title;
      }

      // Retorna dados de humanoides
      function getHumanoidData() {
        // Identificadores
        var cardRace = card.content.typeset.race,
            cardRole = card.content.typeset.role.name,
            cardExperience = card.content.typeset.experience.grade;

        // Define título da carta
        cardData.title = `${ m.languages.keywords.getExperienceGrade( cardExperience ) } ${ m.languages.keywords.getRoleName( cardRole ) }`;

        // Define subtítulo da carta
        cardData.subtitle = m.languages.keywords.getRace( cardRace );

        // Define designação completa da carta
        cardData.fullDesignation = `${ cardData.subtitle } ${ cardData.title }`;

        // Define epígrafe da carta
        Object.assign( cardData, ( function () {
          // Identificação da carta
          switch( `${ cardRace }-${ cardRole }` ) {
            case 'human-maceman':
              return {
                epigraph:
                  'Most current human societies are not in the habit of fighting with dedicated macemen. There, maces, thus, are most commonly employed as sidearms.'
              };
            case 'human-swordsman':
              return {
                epigraph:
                  'Human swordsmen usually dedicate themselves, above all, to duels. Dueling manuals, anchored by an ancient tradition, teach them how to handle swords with excellence.'
              };
            case 'human-axeman':
              return {
                epigraph:
                  'Human axemen are generally nobles versed in the handling of the pollaxe. They commonly use it in duels, but sometimes also take it to wars.'
              };
            case 'human-spearman':
              return {
                epigraph:
                  'In time of war, humans tend to raise waves of spearmen. Many, with no fighting experience, carry simple and inexpensive spears, whereas those with experience often use halberds.'
              };
            case 'human-slingman':
              return {
                epigraph:
                  'Due to the spread of easier-to-use ranged weapons, the human societies that train slingmen are shrinking. Some slingmen, nevertheless, still find a place on the battlefields.'
              };
            case 'human-bowman':
              return {
                epigraph:
                  'Since ancient times, bowmen have headed many human armies. Those who use longbows enjoy remarkable social prestige.'
              };
            case 'human-crossbowman':
              return {
                epigraph:
                  'Crossbowmen usually make up the bulk of the ranged combatants in contemporary human armies, because they require little training time.'
              };
            case 'human-theurge':
              return {
                epigraph:
                  'Humans often gather in temples to hear sermons from their theurges, who educate them about their social and spiritual duties.'
              };
            case 'human-warlock':
              return {
                epigraph:
                  'Warlockry is forbidden in most human societies, which tortures and executes anyone found to have consorted with abyssal beings. However, the lust for power seduces many humans into this practice.'
              };
            case 'human-wizard':
              return {
                epigraph:
                  'Few channelers are well-liked and intelligent enough to enroll at human arcane academies, by default run by the clergy. Those who are admitted there learn to control their mana.'
              };
            case 'human-sorcerer':
              return {
                epigraph:
                  'When with no place in the clergy or in arcane academies, humans who want to develop their channeling must usually do so in secrecy. However, some are tolerated as diviners or mercenaries.'
              };
            case 'orc-maceman':
              return {
                epigraph:
                  'Orc macemen traditionally fight with massive gadas, whose weight surpasses 20 kilograms. However, those with not much strength yet usually use clubs, and act as scouts and signallers.'
              };
            case 'orc-axeman':
              return {
                epigraph:
                  'The battle axe is often the most valued weapon of orc tribes. Many axemen from these tribes also use shields, although they are not averse to amassing battle scars.'
              };
            case 'orc-spearman':
              return {
                epigraph:
                  'Spears are used by orcs mainly for hunting, which is the main way their tribes are fed. There, hunters often do not differentiate beasts from humanoids that are in the vicinity.'
              };
            case 'orc-bowman':
              return {
                epigraph:
                  'Although orcs lack the dexterity to be bowmen as proficient as humans and elves, their musculature allows them to use bows more powerful than the ones of such races.'
              };
            case 'orc-warlock':
              return {
                epigraph:
                  'Many orcs try to make pacts with entities worshiped by their tribe, but only a handful get the interest of any. Those who succeed instill fascination and respect in their peers.'
              };
            case 'orc-sorcerer':
              return {
                epigraph:
                  'In an orc tribe, the female orcs traditionally occupy servile positions. Those with mana, however, become shamans, and by extension are the moral and spiritual pillar of their tribe.'
              };
            case 'elf-swordsman':
              return {
                epigraph:
                  'Elves who inhabit a forest often patrol the outskirts of their community with swordsmen. When necessary, these swordsmen are also sent for ambushes, skirmishes, escorts, and the like.'
              };
            case 'elf-spearman':
              return {
                epigraph:
                  'Usually, elves only recruit spearmen for warfare. Nevertheless, their race dexterity allows them to handle spears with ease, and it is common for the more experienced to fight with one in each hand.'
              };
            case 'elf-slingman':
              return {
                epigraph:
                  'Many forest-dwelling elves have used slings since they were young, as a hobby. There, although bowmen are often preferred for combat, slingmen with good aim sometimes are also recruited.'
              };
            case 'elf-bowman':
              return {
                epigraph:
                  'Elves are able to easily fire arrows in rapid succession, and without impairing their aim. However, the use of longbows is rare among them, as they generally have little physical strength.'
              };
            case 'elf-theurge':
              return {
                epigraph:
                  'Elf theurges care for the preservation of their community, and the environment in which it is. To that end, they take it upon themselves to repel intruders, often lethally.'
              };
            case 'elf-warlock':
              return {
                epigraph:
                  'Elves entangled with warlockry usually seek to better study and experience the astral environment. By stigma or free will, many become hermits, living in ever greater attunement with the Abyss.'
              };
            case 'elf-wizard':
              return {
                epigraph:
                  'For most elves, a wizard\'s success lies in the use of magic in all its applications: from ostentation to subtlety; from power over the matter to power over the mind.'
              };
            case 'dwarf-maceman':
              return {
                epigraph:
                  'In the underground, maces have no place in the dwarven rules of war. On the other hand, they are the most common weapons of criminals there, as well as of autonomous dwarves living on the surface.'
              };
            case 'dwarf-swordsman':
              return {
                epigraph:
                  'Once upon a time, legionaries were the core of underground dwarven armies. Many of their descendants still follow this role, but now they act only as guards of the civil order and of noble Houses.'
              };
            case 'dwarf-axeman':
              return {
                epigraph:
                  'For underground dwarves, axes are gladiator weapons. There, those of little renown fight each other with war axes, whereas veterans, which usually represent a noble House, wield pollaxes.'
              };
            case 'dwarf-spearman':
              return {
                epigraph:
                  'Current wars between underground dwarves follow protocols, which schedule each battle. In one, formations of pikemen face each other, and the battle is ended after a certain amount of broken ranks.'
              };
            case 'dwarf-crossbowman':
              return {
                epigraph:
                  'Crossbows are rarely seen in the underground, due to the dwarves\' customs and the structure of their cities, which do not favor ranged weapons. However, they are widely used by dwarves on the surface.'
              };
            case 'halfling-swordsman':
              return {
                epigraph:
                  'Halflings normally only use wooden swords, for recreation. Among those with actual swords, their purpose is generally restricted to self-defense or the defense of major establishments.'
              };
            case 'halfling-spearman':
              return {
                epigraph:
                  'By default, halfling spearmen prevent internal conflicts in their towns, and guard them against external threats. The more experienced ones are often trained to disarm larger races.'
              };
            case 'halfling-slingman':
              return {
                epigraph:
                  'Rather than facing larger races directly, halflings prefer to launch sneak attacks at them when possible. For this, they usually hide slingmen, or place them in hard-to-reach locations.'
              };
            case 'halfling-bowman':
              return {
                epigraph:
                  'While it is uncommon for halfling towns to train bowmen for combat, some encourage the practice of archery by organizing periodic bow shooting events.'
              };
            case 'halfling-crossbowman':
              return {
                epigraph:
                  'In a halfling town, all the residents are expected to contribute to defending it from attacks. Thereby, they often learn to use crossbows when young, progressing according to their will and aptitude.'
              };
            case 'halfling-theurge':
              return {
                epigraph:
                  'Theurges of halfling towns are often sages and oracles. They, thus, release their mana in mental pleas to foretell, induce and avert events, and advise their people about the omens received.'
              };
            case 'halfling-sorcerer':
              return {
                epigraph:
                  'The fragility of halflings leads many of their towns to form special squads of powthes, meant to engage in combats too risky for their mundane combatants.'
              };
            case 'gnome-spearman':
              return {
                epigraph:
                  'Wars are rare in gnome societies. There, a commune usually has no more than a handful of mundane combatants — usually, spearmen — for its defense, many of whom have never been in combat.'
              };
            case 'gnome-slingman':
              return {
                epigraph:
                  'Some gnome communes have a significant amount of slingmen, although this is mostly for cultural reasons, since many recreational activities in these communes use slings.'
              };
            case 'gnome-crossbowman':
              return {
                epigraph:
                  'In most situations, gnomes fight with only their minds, subduing their opponent\'s will. Against the more resolute or against large enemy groups, crossbows are also often used.'
              };
            case 'gnome-theurge':
              return {
                epigraph:
                  'Legend has it that the magical energy inherent in every gnome is a gift from Celestia. In the hope that it never ceases to flow, gnome theurges often build relationships with celestial beings.'
              };
            case 'gnome-warlock':
              return {
                epigraph:
                  'No gnome needs pacts to channel. Even so, there is warlockry in some of their communes, but there it consists of the submission of abyssal beings, in order for them to be used for the communal good.'
              };
            case 'gnome-wizard':
              return {
                epigraph:
                  'In gnome societies, wizards are often polymaths. Many serve as educators, teaching new generations how to control and responsibly use their magical energy.'
              };
            case 'goblin-maceman':
              return {
                epigraph:
                  'Goblins seek fights in which they can quickly neutralize their opponents. One method they commonly employ to this end is the use of paralyzing poisons, coated to weapons such as flails.'
              };
            case 'goblin-axeman':
              return {
                epigraph:
                  'When a pack of goblins captures a humanoid alive, they usually entertain the pack until their death. Many of the plays use axes, through which the pack\'s offspring learn to handle them efficiently.'
              };
            case 'goblin-crossbowman':
              return {
                epigraph:
                  'Due to their poor eyesight, goblins avoid using ranged weapons. Despite that, many of their packs tend to keep around a handful of the crossbows they find in their raids, for contingencies.'
              };
            case 'goblin-sorcerer':
              return {
                epigraph:
                  'Channelers often command goblin packs, eliminating their competitors. When one dies, it is common for their pack to dissolve into smaller ones, which fight for command until a new channeler holds it.'
              };
            case 'ogre-maceman':
              return {
                epigraph:
                  'In ogre villages, macemen are usually second-class warriors: men of average strength, who make up the majority of their village\'s fighters.'
              };
            case 'ogre-axeman':
              return {
                epigraph:
                  'When feasible, most ogres – particularly, the sturdier ones – prefer to face their enemies with their bare hands. For armed combats, these ogres are usually armed with axes.'
              };
            case 'ogre-slingman':
              return {
                epigraph:
                  'In an ogre village, skinny men tend to occupy lowly roles. Those, however, who wish to engage in combats are generally accepted as slingmen, provided they are skilled.'
              };
            case 'ogre-wizard':
              return {
                epigraph:
                  'Out of superstition, ogre villages usually forbid all practices of magic, except for those that can be used as an antidote to this poison.'
              };
          }
        } )() );
      }

      // Retorna dados de fichas
      function getTokenData() {
        // Identificadores
        var cardRace = card.content.typeset.race,
            cardName = card.name;

        // Se ficha for de um morto-vivo, ajusta seu nome para que desconsidere seu sufixo
        if( card instanceof m.Undead ) cardName = cardName.slice( 0, cardName.search( '-' ) );

        // Atribui à carta dados diversos em função de seu nome
        Object.assign( cardData, ( function () {
          // Identificação da carta
          switch( cardName ) {
            case 'bear':
              return {
                title: m.languages.keywords.getRace( cardRace ),
                subtitle: m.languages.keywords.getAttachability( 'Beast' ),
                epigraph:
                  'Brown bears have a formidable build. When fighting, they use their claws and fangs.'
              };
            case 'wolf':
              return {
                title: m.languages.keywords.getRace( cardRace ),
                subtitle: m.languages.keywords.getAttachability( 'Beast' ),
                epigraph:
                  'A single wolf is not usually a problem for provisioned fighters, but in numbers they can become a significant threat.'
              };
            case 'swarm':
              return {
                title: m.languages.keywords.getRace( cardRace ),
                subtitle: m.languages.keywords.getAttachability( 'Beast' ),
                epigraph:
                  'A swarm of bees cannot be dispersed by conventional weapons, and attacks its target relentlessly.',
                effects:
                  'Cannot be the direct target of attacks and spells.\n\n' +
                  'Its attack: lasts 5 segments, in which 2 points are inflicted per segment; while in progress, occupies its target; once inflicts 5 damage points to its target, stuns them until it finishes; when finished, removes this creature.\n\n' +
                  'Is always levitated.'
              };
            case 'golem':
              return {
                title: m.languages.keywords.getRace( cardRace ),
                subtitle: m.languages.keywords.getAttachability( 'Construct' ),
                epigraph:
                  'Made of iron, golems are animated by transferring a humanoid soul into their body. This soul, no longer having memories and free will, is incapable of anything other than serving its master.'
              };
            case 'golden-salamander':
              return {
                title: m.languages.keywords.getRace( 'goldenSalamander' ),
                subtitle: m.languages.keywords.getAttachability( 'Construct' ),
                epigraph:
                  'The magical fire, when imbued with intent, commonly appears as a giant salamander. Its flames are tamed so that they are directed at the enemies of their master.',
                effects:
                  'In post-combats, loses 8 health points.'
              };
            case 'indigo-salamander':
              return {
                title: m.languages.keywords.getRace( 'indigoSalamander' ),
                subtitle: m.languages.keywords.getAttachability( 'Construct' ),
                epigraph:
                  'A fire imbued with wickedness emits more heat, but becomes wilder. Dubbed fiendfyre, it sustains itself on the agony of the one it consumes, and is intoxicated by the will to extinguish.',
                effects:
                  'In post-combats, loses 8 health points; in combats, restores 1 health point for every 2 damage points it inflicts.\n\n' +
                  'Becomes chaotic and permanently uncontrollable as soon as its summoner is inactivated, or in the post-combat of a turn in whose combat it did not commit "attack".\n\n' +
                  'Ends any target that removes.'
              };
            case 'undead':
              return {
                title: `${ m.languages.keywords.getRace( card.sourceBeing.content.typeset.race ) } ${ m.languages.keywords.getRace( cardRace ) }`,
                subtitle: m.languages.keywords.getAttachability( 'Construct' ),
                epigraph:
                  'Dead bodies are animated through the same principle that drives other animations. Their accessibility in battles makes their use in warfare particularly common.'
              };
            case 'tulpa':
              return {
                title: m.languages.keywords.getRace( cardRace ),
                subtitle: m.languages.keywords.getAttachability( 'AstralBeing' ),
                epigraph:
                  'Tulpas are thought-forms with enough substance to manifest outside of their creator mind. When very energetically strengthened, they tend to serve as mana food for channelers.',
                effects:
                  'In post-combats, restores 2 energy points.'
              };
            case 'spirit':
              return {
                title: m.languages.keywords.getRace( cardRace ),
                subtitle: m.languages.keywords.getAttachability( 'AstralBeing' ),
                epigraph:
                  'Spirits are consciousnesses of the [unawakened/deceased], who roam the ethereal plane. Even though they are not visible to most physical beings, mental interactions between the two are common.',
                effects:
                  'Attack "rapture" only targets those whose current health is equal to or less than half of their base health.\n\n' +
                  'In the overtime of attack "rapture", the opponent\'s usable fate point reduces that attack\'s damage to 0, whereas your usable fate point only negates this possible effect.'
              };
            case 'demon':
              return {
                title: m.languages.keywords.getRace( cardRace ),
                subtitle: m.languages.keywords.getAttachability( 'AstralBeing' ),
                epigraph:
                  'Demons are native of the Abyss, a plane of high negativity. There, they enslave spirits, mainly to benefit from their energy and use them in internal conflicts or in operations on the ethereal plane.',
                effects:
                  'Attack "rapture" only targets those whose current health is equal to or less than 3/4 of their base health.'
              };
            case 'angel':
              return {
                title: m.languages.keywords.getRace( cardRace ),
                subtitle: m.languages.keywords.getAttachability( 'AstralBeing' ),
                epigraph:
                  'Angels inhabit Celestia, a plane so subtle that no spirits drawn there are known to have returned. They hold extreme power and positivity, but, always impassive and distant, are inscrutable.',
                effects:
                  'Cannot be the direct target of attacks and spells.\n\n' +
                  'Is removed as soon as you use a negative spell.'
              };
          }
        } )() );

        // Define designação completa da carta
        cardData.fullDesignation = cardData.title;
      }

      // Retorna dados de equipamentos
      function getItemData() {
        // Identificadores
        var { equipage: cardEquipage, size: cardSize, grade: cardGrade } = card.content.typeset,
            cardName = card.name,
            sizeIndex = cardName.match( new RegExp( '(?<=^|-)' + cardSize + '-' ) )?.index;

        // Quando aplicável, ajusta nome da carta para que apenas leve em consideração o que vier após seu tamanho
        if( typeof sizeIndex == 'number' ) cardName = cardName.slice( sizeIndex + cardSize.length + 1 );

        // Define subtítulo da carta
        cardData.subtitle = m.languages.keywords.getEquipage( cardEquipage );

        // Atribui à carta dados diversos em função de seu nome
        Object.assign( cardData, ( function () {
          // Identificação da carta
          switch( cardName ) {
            case 'smooth-club':
              return {
                title: 'Smooth Club',
                epigraph:
                  'Although there are more sophisticated weapons for every fighting situation, in many cases a simple club is enough.'
              };
            case 'spiked-club':
              return {
                title: 'Spiked Club',
                epigraph:
                  'When in doubt about whether a simple club will be enough for a fight, primitive peoples often add spikes to it.'
              };
            case 'flanged-mace':
              return {
                title: 'Flanged Mace',
                epigraph:
                  'Flanged maces, above all, counter heavy armors, because their flanges minimize the risk of collisions against them being deflected.',
                effects:
                  'The penetration of attack "bash" does not affect: resistances from garments whose weight is light; natural resistances other than from golems and from "Ironskin".'
              };
            case 'war-hammer':
              return {
                title: 'War Hammer',
                epigraph:
                  'War hammers are designed to destroy heavy armors – and whoever is wearing any.',
                effects:
                  'The penetration of attack "bash" does not affect: resistances from garments whose weight is light; natural resistances other than from golems and from "Ironskin".\n\n' +
                  'This weapon is withdrawn if attack "thrust" inflicts at least 1 attack point on its target but does not remove them.'
              };
            case 'gada':
              return {
                title: 'Gada',
                epigraph:
                  'Gadas, employed since the dawn of many civilizations, are still effective weapons, but only when used by combatants with adequate strength.',
                effects:
                  'If attack "bash" inflicts at least 1 damage point on its target, they are stunned for the rest of the current segment if their player does not spend 1 deniable fate point.'
              };
            case 'flail':
              return {
                title: 'Flail',
                epigraph:
                  'Flails do not make accurate attacks, but since they happen in quick succession, eventually some hits its target.',
                effects:
                  'Attack "bash" cannot be defended with "block".'
              };
            case 'smasher-maul':
              return {
                title: 'Smasher Maul',
                epigraph:
                  'Undaunted, the dwarf struck with his enchanted maul a powerful blow against the enemy\'s chest. Upon impact, nothing remained of his rocky body but ruin and dust.',
                effects:
                  'If attack "bash" inflicts at least 1 damage point on its target, they are stunned for the rest of the current segment if their player does not spend 1 deniable fate point.\n\n' +
                  'Attack "bash" withdraws targets attached to "Stoneskin" when it inflicts on them a critical damage.'
              };
            case 'gladius':
              return {
                title: 'Gladius',
                epigraph:
                  'Until metallurgical knowledge made it possible to produce larger swords, gladiuses were a customary weapon among swordsmen. Currently, they are mainly used for self-defense.'
              };
            case 'falchion':
              return {
                title: 'Falchion',
                epigraph:
                  'In battles, falchions are often sidearms, used by those who would rather not be in a melee combat if they can avoid it.'
              };
            case 'bastard-sword':
              return {
                title: 'Bastard Sword',
                epigraph:
                  'Any sword small enough to be used with only one hand, but large enough to increase its performance when used with two hands is called a bastard sword.'
              };
            case 'longsword':
              return {
                title: 'Longsword',
                epigraph:
                  'Due to their size, the use of longswords for everyday defense is impractical. In order for them to be drawn quickly, combatants typically carry them on their shoulders.'
              };
            case 'radiance':
              return {
                title: 'Radiance',
                epigraph:
                  'When drawn, from the Shining Sword radiates a luminance like that of a sun. With a soft touch and penetrating ardor, those who look at this light have their hearts warmed, and their souls illuminated.',
                effects:
                  'In pre-combats or as soon as it is used, owner and your other biotic beings in their card slot gain 3 emboldened markers.\n\n' +
                  'It removes from owner and those in their card slot the "possessed" condition, and prevents them from gaining it.\n\n' +
                  'Tokens in owner\'s card slot: are removed, if they are owned; otherwise, become chaotic and permanently uncontrollable.'
              };
            case 'battle-axe':
              return {
                title: 'Battle Axe',
                epigraph:
                  'Despite their short range, it doesn\'t take much dexterity for battle axes to inflict fatal wounds on those they hit.'
              };
            case 'bardiche':
              return {
                title: 'Bardiche',
                epigraph:
                  'Few are those who face a bardicher without adequate protection. Even fewer are those who live to risk it a second time.'
              };
            case 'pollaxe':
              return {
                title: 'Pollaxe',
                epigraph:
                  'Pollaxes are usually the polearms most appreciated by the nobility. Manuals teaching how to use them in duels abound, and commonly the champion of one has practiced their use from an early age.'
              };
            case 'desolator':
              return {
                title: 'Desolator',
                epigraph:
                  'Enemies flee in droves at the sight of the Desolating Scythe; everyone has heard about how it outrages Death. So cruel, just taking the flesh is not enough: it also claims the soul of whom it catches.',
                effects:
                  'In pre-combats or as soon as it is used, owner gains 5 feared markers.\n\n' +
                  'Ends any target that removes.'
              };
            case 'spear':
              return {
                title: 'Spear',
                epigraph:
                  'Easy to produce and – even by civilians – easy to use, few are the armies in which spears are not the main melee weapon.',
                effects:
                  'Attack "throw" withdraws this weapon if it does not remove its target or if owner\'s card slot is controlled by the opponent.'
              };
            case 'ranseur':
              return {
                title: 'Ranseur',
                epigraph:
                  'Ranseurs are spears with laminated side projections, capable of better intercepting attacks and of disarming the opponent.',
                effects:
                  'In combat breaks of defense "repel" against a weapon attack, the attacking weapon is withdrawn if its attack points are less than the final defense points by a difference of 3 points or more.'
              };
            case 'halberd':
              return {
                title: 'Halberd',
                epigraph:
                  'Halberds often replace plain spears in well-equipped armies, and are feared for both their slashing and piercing capacity.'
              };
            case 'pike':
              return {
                title: 'Pike',
                epigraph:
                  'The biggest benefit of pikes lies in the square formation of their combatants, in which more and more ranks of pikemen launch attacks as the distance between the formation and the enemy decreases.',
                effects:
                  'Owner gains 1 free attack per attack made by other card of yours in the same card slot through a pike\'s "thrust" maneuver. ' +
                  'This attack: occurs after the one that triggered it; uses this weapon\'s "thrust" maneuver; targets an opponent\'s card chosen by you.\n\n' +
                  'If a single attack triggers more than 1 free attack through this effect, they occur in the order in which each committer occupied the current card slot, from first to last.'
              };
            case 'drill-spear':
              return {
                title: 'Drill Spear',
                epigraph:
                  'With proper momentum, this spear makes its way into the body of enemies protected even by heavy armor.',
                effects:
                  'Attack "throw" withdraws this weapon if it does not remove its target or if owner\'s card slot is controlled by the opponent.'
              };
            case 'buckler':
              return {
                title: 'Buckler',
                epigraph:
                  'Bucklers are small round shields, usually metallic. They do not provide high protection, but neither reduce the wearer\'s mobility, and are accessible to most combatants.'
              };
            case 'rondache':
              return {
                title: 'Rondache',
                epigraph:
                  'Rondaches are medium-sized round shields, usually metallic. They balance protection and mobility.'
              };
            case 'scutum': {
              // Define variável para texto sobre efeito
              let damageLimit = cardSize == 'large' ? 150 : cardSize == 'medium' ? 100 : 50;

              return {
                title: 'Scutum',
                epigraph:
                  'Scutums are rectangular wooden shields, capable of covering their wielder completely. They provide great protection, but are fragile, and tend to crack after sustaining strong collisions.',
                effects:
                  `This weapon is withdrawn after defense "block" prevents, over 1 or more commitments, a total of ${ damageLimit } damage points.`
              };
            }
            case 'aspis':
              return {
                title: 'Aspis',
                epigraph:
                  'Aspis are round wooden shields, coated in bronze. They offer good protection, but at the expense of very limited mobility.'
              };
            case 'watchful-shield':
              return {
                title: 'Watchful Shield',
                epigraph:
                  'With his spear, he launched several thrusts at me in quick succession, but my shield, magically animated, propelled itself in my defense faster than my instinct could keep up.'
              };
            case 'sling':
              return {
                title: 'Sling',
                epigraph:
                  'Normally, a shooter needs years of practice with a sling to be able to use it effectively in combat. Its shots, however, are in many cases more lethal than those from bows.'
              };
            case 'shortbow':
              return {
                title: 'Shortbow',
                epigraph:
                  'Bows are weapons relatively simple to make, but they require strength and a lot of practice to be used effectively.'
              };
            case 'longbow':
              return {
                title: 'Longbow',
                epigraph:
                  'Longbows are usually almost as tall as the wielder. At the expense of higher strength, their bowstring can be stretched for a greater distance than that of shortbows, resulting in more powerful shots.'
              };
            case 'crossbow':
              return {
                title: 'Crossbow',
                epigraph:
                  'Crossbows cannot be fired as quickly as bows and slings, but their shots are usually more powerful, and they require little practice to be used effectively.',
                effects:
                  'Attack "shoot": has a flow cost, of 1 segment; does not make free attacks.'
              };
            case 'gambeson':
              return {
                title: 'Gambeson',
                epigraph:
                  'Gambesons are garments padded with many layers of linen, wool and the like. This makes them particularly good at mitigating the force of concussive impacts.'
              };
            case 'chain-mail':
              return {
                title: 'Chain Mail',
                epigraph:
                  'Chain mails are made of interlaced metal rings. Effective mainly against slashes, they are also remarkable for their protection against electric currents if with rings in a circuit down to the ground.'
              };
            case 'scale-armor':
              return {
                title: 'Scale Armor',
                epigraph:
                  'A scale armor consists of small metal plates overlaid on a fabric or leather backing. These armors offer both reasonable protection and coverage.'
              };
            case 'brigandine':
              return {
                title: 'Brigandine',
                epigraph:
                  'Brigandines are textile garments with internal metal plates. Used mainly for their slashing and piercing protection, their biggest disadvantage is their relatively small coverage.'
              };
            case 'plate-armor':
              return {
                title: 'Plate Armor',
                epigraph:
                  'Among mundane armors, plate armors offer the best overall protection, with great coverage. However, their high production cost restricts their use to only the most valuable combatants.'
              };
            case 'sublime-robe':
              return {
                title: 'Sublime Robe',
                epigraph:
                  'This robe, usually white, cannot be stained by mundane means, and radiates an intense aura of magnificence, capable of fascinating those who see it.',
                effects:
                  'In pre-combats, owner gains 5 awed markers.\n\n' +
                  'This garment has effect only while it is the only one used by owner.'
              };
            case 'absorption-robe':
              return {
                title: 'Absorption Robe',
                epigraph:
                  'This robe has been enchanted to absorb part of the mana released by its wearer, who can easily reuse it. It is particularly useful in channelings that require much magical energy.',
                effects:
                  'Owner immediately restores 1/3 – rounded down – of the mana they spend on each [channeling/sustaining] of theirs.\n\n' +
                  'This garment has effect only while it is the only one used by owner.'
              };
            case 'martyr-shroud':
              return {
                title: 'Martyr Shroud',
                epigraph:
                  'Praised will be those who with a martyr soul dedicate their lives in this war, for the blood that will dye their shrouds will testify to the annals their unbreakable faith in the victory of our cause.',
                effects:
                  'As soon as owner is withdrawn by the opponent, you gain 1 transitive fate point.\n\n' +
                  'This garment has effect only while it is the only one used by owner.'
              };
            case 'maniphile-cuirass':
              return {
                title: 'Maniphile Cuirass',
                epigraph:
                  'Combatants facing powthes often feel more protected wearing a mana deflection cuirass than wearing any plate armor.',
                effects:
                  'Every shot with mana damage that directly targets a being in owner\'s card slot other than them changes its target to owner.\n\n' +
                  'This garment\'s coverage is considered 8 for its mana resistance.'
              };
            case 'bone-mail':
              return {
                title: 'Bone Mail',
                epigraph:
                  'Due to their facility in absorbing life energy, the bones from mails are often enchanted in order to capture some of this energy dispersed upon death, and then release it as ether.',
                effects:
                  'In post-combats, those in owner\'s card slot suffer 1 attack of 5 points and 1 ether damage point. That damage is, until it has 5 points, increased by 1 point per troop that is withdrawn while this garment is in use.\n\n' +
                  'This garment\'s attack damage: resets to 1 point if the garment is inactivated; when greater than 1, in pre-combats is reduced by 1 point.'
              };
            case 'robe-of-the-magi':
              return {
                title: 'Robe of the Magi',
                epigraph:
                  'It\'s said that in time immemorial an elder moved part of his soul into this robe, aiming to eternize his deeds. The fact is that, with it, even the magic of novices is confused with that of archmages.',
                effects:
                  'Channelings from owner gain automatically and for free the effects of "Quicken", "Extend" and "Empower", spells whose channeling therefore becomes disabled for owner.\n\n' +
                  'This garment has effect only while it is the only one used by owner.'
              };
            case 'armor-of-the-heroes':
              return {
                title: 'Armor of the Heroes',
                epigraph:
                  'Legends abound about heroes who, in defense of their people, won fights against primordial monsters. Currently, this armor seems to be the only possible remnant of the ones worn by these heroes.'
              };
            case 'horn': {
              // Define variável para texto sobre efeito
              let segmentsAmount = cardSize == 'large' ? '3 segments' : cardSize == 'medium' ? '2 segments' : '1 segment';

              return {
                title: 'Horn',
                epigraph:
                  'In battles, horns are used to alert troops about the completion of a certain action or event.',
                effects:
                  `In combats, enables for owner the partial action "prepare", by which your troops to become prepared within ${ segmentsAmount } after the one in which this action was finished do so after this action finishes.`
              };
            }
            case 'pavise':
              return {
                title: 'Pavise',
                epigraph:
                  'The pavise is a rectangular shield that, commonly similar in size to its carrier, is fixed to the ground in front of the carrier to provide them cover against projectiles.',
                effects:
                  'Owner cannot be the direct target of offensive ranged maneuvers.\n\n' +
                  'This implement has no effect while the owner is levitated, or in an engagement zone, or occupied with the action "attack" or with an act that results in a magical shot when finished.'
              };
            case 'poison':
              return {
                title: 'Poison',
                epigraph:
                  'A good dose of any of the most potent poisons is enough to tumble even the largest creatures.',
                effects:
                  'Attacher must have an attack with slashing or piercing damage.\n\n' +
                  'Attacks from attacher with slashing or piercing damage add to their targeted biotic beings 1 diseased marker per attack point that inflicted at least 1 point of one of these damage types.'
              };
            case 'pitch':
              return {
                title: 'Pitch',
                epigraph:
                  'Projectiles dipped in pitch become incendiary, trading accuracy for firepower.',
                effects:
                  'Attacher must be able to attack with "shoot", whose main damage must be piercing.\n\n' +
                  'Attacks "shoot" from attacher gain 2 fire damage points, but double the attack penalty by effective range and decrease their range by 1.'
              };
            case 'scepter-of-command':
              return {
                title: 'Scepter of Command',
                epigraph:
                  'Supreme sovereign, from what is upon earth to what is upon the sky, from what is in the physical to what is in the astral, let this scepter ensure that nothing escapes your power.',
                effects:
                  'Prevents your tokens from [being removed/becoming chaotic or uncontrollable] due to the inactivation of the summoner.\n\n' +
                  'When disused, tokens to which this implement\'s effect was applied immediately suffer the effects it prevented, with the exception of those whose summoner is active again.'
              };
            case 'rod-of-absorption': {
              // Define variável para texto sobre efeito
              let manaLimit = cardSize == 'large' ? 15 : cardSize == 'medium' ? 10 : 5;

              return {
                title: 'Rod of Absorption',
                epigraph:
                  'I walked across the meadow with the rod, until I felt it vibrate slightly in my hand. I lifted it and the gem on its tip, as it began to glow, signaled that it was absorbing the mana it had detected.',
                effects:
                  `In redeployments: enables for owner the action "absorb", when applicable; the action "absorb" from owner attaches the removed mana to this implement, under the total cap of ${ manaLimit } points.\n\n` +
                  'In combats, enables for owner the full actions "mana bolt" – which is like the homonymous maneuver – and "tear" – which is like the homonymous spell –, in which the mana usable by them is the one in this implement.'
              };
            }
            case 'blazing-staff': {
              // Define variável para texto sobre efeito
              let damageAmount = cardSize == 'large' ? 4 : cardSize == 'medium' ? 3 : 2;

              return {
                title: 'Blazing Staff',
                epigraph:
                  'This staff stores an oscillating amount of energy, which is converted into fire when shot from its mouth. It reaches its peak energy when it becomes almost too hot to touch.',
                effects:
                  'In combats, enables for owner the full action "fire bolt", which is like the "mana bolt" maneuver, with these differences:\n\n' +
                  '1. In each combat, its attack points start at 1, but increase according to the segments already ended in the current combat, at the rate of 1 point per 3 segments.\n\n' +
                  `2. Its attack damage is ${ damageAmount } fire points.`
              };
            }
            case 'shadow-wand': {
              // Define variável para texto sobre efeito
              let maxEnergy = cardSize == 'large' ? 8 : cardSize == 'medium' ? 6 : 4;

              return {
                title: 'Shadow Wand',
                epigraph:
                  'This wand, named after the shadow people, is capable of consuming spirits. It can also eject the ether of the consumed spirits, through the shooting of an explosive sphere.',
                effects:
                  `In combats, enables for owner the full actions: "consume", which is like the homonymous spell, with the difference that it targets those whose current energy – attached to this implement as mana points – is at most ${ maxEnergy } points and that fate points are not usable; "ether blast", which is a shot of R3 range that targets a card slot and makes against its occupants 1 attack of up to 10 points and 3 ether damage points, in which per attack point is removed 1 point of the mana attached to this implement.`
              };
            }
            case 'shock-gauntlets': {
              // Define variável para texto sobre efeito
              let damageAmount = cardSize == 'large' ? 3 : cardSize == 'medium' ? 2 : 1;

              return {
                title: 'Shock Gauntlets',
                epigraph:
                  'Some gauntlets are magically ionized, so that they release an electric discharge upon strong collisions. The shock they generate, rarely lethal, is mostly a means of stunning its recipient.',
                effects:
                  `Attacks "unarmed" from owner gain a collateral shock damage of ${ damageAmount } points.`
              };
            }
            case 'strength-bracelets':
              return {
                title: 'Strength Bracelets',
                epigraph:
                  'These bracelets not only increase the wearer\'s strength, but also make them more resistant to diseases and other physical illnesses.',
                effects:
                  'In pre-combats, owner gains 2 strengthened markers.'
              };
            case 'resolve-diadem':
              return {
                title: 'Resolve Diadem',
                epigraph:
                  'This diadem sharpens the mind of the wearer. Once girded, its wearer is seized by an intense presence of mind, even if before they were full of reluctance or languor.',
                effects:
                  'In pre-combats, owner gains 2 enlivened markers.'
              };
            case 'vigil-amulet':
              return {
                title: 'Vigil Amulet',
                epigraph:
                  'The death of who wears this amulet does not leave them too far from the living. The spirit of the dead is still able to perform some of their earthly duties, provided they are committed to that.',
                effects:
                  'Reactivates owner in the pre-combat of the battle turn following the one in which they are withdrawn, while permanently projected and occupying an unoccupied card slot of your field grid, chosen by you.\n\n' +
                  'This implement has no effect if in the pre-combat in which it would take place there is no unoccupied card slot in your field grid.'
              };
            case 'orichalcum-pendant':
              return {
                title: 'Orichalcum Pendant',
                epigraph:
                  'The orichalcum, a now precious metal, was once used extensively. Its antimagical properties granted cities a degree of stability and security rarely attainable nowadays.',
                effects:
                  'In combats, automatically and for free negates the effect of the first [Enoth/Voth] spell whose direct target is owner.\n\n' +
                  'In a combat, this implement\'s effect becomes reactivable every 3 segments since the one in which it was last activated.'
              };
            case 'ring-of-protection':
              return {
                title: 'Ring of Protection',
                epigraph:
                  'The captain is never seen without that ring. And, after all, why should he? After surviving the third assassination attempt, we begin to believe that the ring is indeed a kind of protective talisman.',
                effects:
                  'In combats, the first time in which owner is targeted by an opponent\'s act that allows you to spend 1 fate point, this point is used automatically and for free.'
              };
            case 'wolfmancy-flute':
              return {
                title: 'Wolfmancy Flute',
                epigraph:
                  'When it plays a certain tune, this flute emits a sound that, inaudible to humanoids, attracts the attention of wolves in the vicinity. As they approach its emitter, the melody induces them to obey.',
                effects:
                  'During this implement use, owner becomes occupied, and can disuse it by committing "abort".\n\n' +
                  'In post-combats, if this implement was in use in the last combat for at least its last 15 segments, it summons 2 wolves to an engagement zone chosen by you.'
              };
            case 'ectoplasm-urn': {
              // Define variável para texto sobre efeito
              let manaLimit = cardSize == 'large' ? 15 : cardSize == 'medium' ? 10 : 5;

              return {
                title: 'Ectoplasm Urn',
                epigraph:
                  'The acolyte spent the day with the urn, collecting remnants of mana in the city. At night, she returned it to the temple, and when it was opened its ectoplasm quenched the needs of the spirits there.',
                effects:
                  `In redeployments: enables for owner the action "absorb", when applicable; the action "absorb" from owner attaches the removed mana to this implement, under the total cap of ${ manaLimit } points.\n\n` +
                  'In combats, enables for owner the partial action "energize", by which you remove from this implement up to all the mana attached to it and choose a [spirit/demon] of yours to gain the removed amount, while converted into energy points.'
              };
            }
            case 'flying-carpet':
              return {
                title: 'Flying Carpet',
                epigraph:
                  'Indefatigable and as fast as the best horses, flying carpets are a great means of locomotion. However, they cannot carry much weight, and must be constantly maneuvered by their rider.',
                effects:
                  'Owner becomes levitated.\n\n' +
                  'In combats, enables for owner the partial action "relocate", whose effect is as in redeployments, with the difference that you can place the committer in occupied engagement zones.\n\n' +
                  'This implement has no effect while owner\'s weight count is above 3.'
              };
            case 'boots-of-levitation': {
              // Define variável para texto sobre efeito
              let weightCount = cardSize == 'large' ? 0 : cardSize == 'medium' ? 1 : 2;

              return {
                title: 'Boots of Levitation',
                epigraph:
                  'As I put on the boots, my feet slipped out of the ground. I volitated to the center of the battle, and from above I shot many of the enemies without them being able to do anything about it.',
                effects:
                  'Owner becomes levitated.\n\n' +
                  `This implement has no effect while owner\'s weight count is above ${ weightCount }.`
              };
            }
            case 'awareness-potion':
              return {
                title: 'Awareness Potion',
                epigraph:
                  'When I drink this potion, I become more attentive, and immediately feel like I know the best way to proceed in every situation I find myself in.',
                effects:
                  'This implement is a consumable.\n\n' +
                  'In the combat following its use: if target is a creature that is not forwarded, they become forwarded; otherwise, their initiative becomes 10.'
              };
            case 'nimbleness-potion':
              return {
                title: 'Nimbleness Potion',
                epigraph:
                  'Those who drink this potion become restless, and can exercise the body untiringly. However, only the most resistant are not debilitated by the bodily exhaustion that marks the end of its effect.',
                effects:
                  'This implement is a consumable.\n\n' +
                  'In the combat following its use, target\'s agility has 5 recovery points, applicable for maneuvers and any other use case.\n\n' +
                  'In the post-combat following its use, if target\'s stamina is less than 8, they are withdrawn if you do not spend 1 deniable fate point.'
              };
            case 'alertness-potion':
              return {
                title: 'Alertness Potion',
                epigraph:
                  'Used in risky situations, whoever takes this potion is able to glimpse, just before it happens, a future where their life comes to an end, but against which there is usually time to take precautions.',
                effects:
                  'This implement is a consumable.\n\n' +
                  'In the combat following its use, as soon as the opponent removes target for the first time, the flow goes back 5 segments, or, lacking that amount, until the beginning of the combat.\n\n' +
                  'In the new resolution of the reverted segments: this implement\'s effects are suppressed; the use of "The Vision" is disabled.'
              };
            case 'anticombustible-oil':
              return {
                title: 'Anticombustible Oil',
                epigraph:
                  'This oil inhibits combustion, quickly extinguishing any flames set over the place where it was applied.',
                effects:
                  'This implement is a consumable.\n\n' +
                  'In the combat following its use: grants target 4 points of natural fire resistance; target cannot become ignited, thus all fire damage directed to them is inflicted immediately.'
              };
            case 'frenzy-fragrance':
              return {
                title: 'Frenzy Fragrance',
                epigraph:
                  'The approaching soldier exuded a raspberry-like aroma, which somehow boiled my blood, and clouded my mind. Under a bestial state, soon all I could think of was to slaughter him.',
                effects:
                  'This implement is a consumable.\n\n' +
                  'In the combat following its use, while occupying target\'s card slot and having will below 8, biotic beings: gain 3 enraged markers; if from the opponent, become uncontrollable, and as soon as possible always commit "attack" against target. Per affected troop of theirs, the opponent can spend 1 deniable fate point to keep them under their control.'
              };
            case 'holy-water':
              return {
                title: 'Holy Water',
                epigraph:
                  'Soldier, do not fear the extraphysical evil: you have been anointed with water blessed by a High Priest. As long as its effect lasts, no astral entity will have power over you.',
                effects:
                  'This implement is a consumable.\n\n' +
                  'In the combat following its use, target cannot be directly targeted by astral beings.'
              };
            case 'mask-of-concealment':
              return {
                title: 'Mask of Concealment',
                epigraph:
                  'After a certain time immobile, whoever is wearing this mask will no longer be detectable by the physical senses: when looking at the wearer, only what is beyond them will be seen.',
                effects:
                  'In combats and after 5 segments without being occupied, as long as stays unoccupied owner cannot be directly targeted by physical beings.\n\n' +
                  'This implement\'s effect is activable both before and after owner has been occupied.'
              };
            case 'mirror-of-attunement':
              return {
                title: 'Mirror of Attunement',
                epigraph:
                  'After looking at it for a while, this mirror starts to reflect the living being that its bearer is thinking about. As the bearer observes the being, an emotional link is established between them.',
                effects:
                  'In pre-combats, you choose 1 troop, to be the target of this implement\'s effect during the current turn.\n\n' +
                  '"Enlivened", "unlivened", "emboldened" and "enraged" markers applied to owner or target are also applied to the other. The inactivation of one or the disuse of this implement does not affect the current conditions of the other, and, on its reuse, this implement has no effect during the rest of the current turn.'
              };
            case 'bell-of-resting':
              return {
                title: 'Bell of Resting',
                epigraph:
                  'The Bell of Resting emits a penetrating tinkle, which, sticking to the mind for hours, causes those who hear it an irresistible psychological fatigue, in which nothing is more desired than a nap.',
                effects:
                  'From the start of the block 1 of combat turns whose numbering is of the same parity as yours, enables for owner the full action "end", which prevents actions in progress and disables flow suspensions during the rest of the current combat.'
              };
            case 'anvil-of-souls':
              return {
                title: 'Anvil of Souls',
                epigraph:
                  'Commonly used to produce golems, this anvil captures the soul of those who die on it, and transfers it to the metal molded therein.',
                effects:
                  'In redeployments: enables for owner the action "summon", when applicable; enables the option "golem" in owner\'s action "summon".\n\n' +
                  'For owner to summon a golem, you must end a troop in your field grid other than them; the golem token is then placed on the card slot previously occupied by the ended troop.'
              };
          }
        } )() );

        // Define designação completa da carta
        cardData.fullDesignation =
          ( cardSize && cardGrade != 'relic' ? `${ m.languages.keywords.getSize( cardSize ) } ` : '' ) + cardData.title +
          ( cardGrade == 'masterpiece' ? ' (M)' : '' );
      }

      // Retorna dados de magias
      function getSpellData() {
        // Identificadores
        var cardName = card.name.slice( card.name.search( '-' ) + 1 );

        // Define subtítulo da carta
        cardData.subtitle = m.languages.keywords.getPath( card.content.typeset.path );

        // Atribui à carta dados diversos em função de seu nome
        Object.assign( cardData, ( function () {
          // Identificação da carta
          switch( cardName ) {
            case 'shape':
              return {
                title: 'Shape',
                epigraph:
                  'The mana employed by other paths is nothing but a derivation of the one used by metothes, which is in its crude state.',
                effects:
                  'Target must be owner, who chooses 1 of their paths other than Metoth.\n\n' +
                  'When [used/sustained], restores 1 mana point of the path chosen by owner.\n\n' +
                  'This spell is disused as soon as the current mana of the chosen path equals its base mana.'
              };
            case 'orchestrate':
              return {
                title: 'Orchestrate',
                epigraph:
                  'Although sensing, expelling and absorbing mana are elementary skills for metothes, they generally need a lot of practice until they can make use of mana directly in its free state.',
                effects:
                  'Target must: be a spell of yours suspended or of owner; be in disuse; have mana cost; be of Metoth. In addition, owner\'s card slot must have mana.\n\n' +
                  'Starts a channeling of target in which owner can assign to its mana cost the mana in their card slot, exclusively or inclusively and under a final value of up to their base Metoth mana.'
              };
            case 'weave':
              return {
                title: 'Weave',
                epigraph:
                  'When the mana of two channelers is linked, both can partially use the other\'s mana, usually in order to channel spells that demand more magical energy than they would have alone.',
                effects:
                  'When defining mana [gains/costs] of owner or target, if up to half of the process is possible for the other, the maximum of that portion – rounded down – is directed to them.\n\n' +
                  'For spells to which this effect is applied, the total mana spent is the one used by other mechanics, such as potency or usage cost.\n\n' +
                  'This spell is disused if [owner/target] is inactive or projected.'
              };
            case 'burn':
              return {
                title: 'Burn',
                epigraph:
                  'Experienced metothes are able to use crude mana in place of polished mana. However, this is an extremely exhausting process, to the point of being fatal if repeated in a short period of time.',
                effects:
                  'Target must: be a spell of yours suspended or of owner; be in disuse; have mana cost; be of an owner\'s path other than Metoth.\n\n' +
                  'Starts a channeling of target in which, after its path\'s mana runs out, owner can assign to its mana cost their Metoth mana, under a final value of up to their base Metoth mana.\n\n' +
                  'Once the channeling of target is finished, this spell is ended.'
              };
            case 'attract':
              return {
                title: 'Attract',
                epigraph:
                  'In the wild, the free mana is clustered in a few, magically more attractive places. Metothes can commonly increase the magical attraction of a place, so as to temporarily reproduce this phenomenon.',
                effects:
                  'If its range allows, any magical shot whose potency is not greater than twice that of this spell and whose target is (in) a card slot adjacent to the one targeted by this spell: changes its target to that of this spell, if it is a card slot; is denied, otherwise.\n\n' +
                  'In addition, until target reaches its attachable mana limit, the mana in its adjacent card slots – from left to right and then from top to bottom – is irreversibly moved to it.'
              };
            case 'wither':
              return {
                title: 'Wither',
                epigraph:
                  'A magically barren place inhibits magical manifestations within its perimeter. Channelers know when they are in such a place by the difficulty they have in sensing there their own mana.',
                effects:
                  'In target: actions “channel” and “sustain” are disabled and, if in progress, prevented; all mana attached to it is removed.\n\n' +
                  'In addition, this spell disables the effect of spells that meet all of these conditions: are not shots; do not have a potency greater than twice that of this spell; are directed to target, its occupants, or these occupants\' attachments.'
              };
            case 'poke':
              return {
                title: 'Poke',
                epigraph:
                  'Although this is usually just an annoying way to get attention, a mental poke is often enough to break the concentration required to channel.',
                effects:
                  'Target must be occupied with "channel" or "sustain".\n\n' +
                  'Prevents target\'s action.\n\n' +
                  'When used, the opponent can spend 1 undeniable fate point to negate the effect of this spell.'
              };
            case 'tear':
              return {
                title: 'Tear',
                epigraph:
                  'Anything woven by magic can be teared apart if a force as potent as that which splices the threads is applied.',
                effects:
                  'Target must be a spell in use, and persistent or permanent.\n\n' +
                  'Withdraws target. You can spend 1 undeniable fate point to, instead, have target be ended.\n\n' +
                  'This spell\'s mana cost is equal to target\'s current potency.'
              };
            case 'freeze':
              return {
                title: 'Freeze',
                epigraph:
                  'Even when a channeler has enough power to confront mighty spells, sometimes the channeler just need them to be silent for a while.',
                effects:
                  'Target must be a spell in use, and persistent or permanent.\n\n' +
                  'Disables target\'s effects, but prevents its current potency from being reduced by its persistence cost, if any.\n\n' +
                  'This spell can persist for up to 2 turns, and its minimum mana cost is equal to 1/3 of target\'s current potency.'
              };
            case 'suppress':
              return {
                title: 'Suppress',
                epigraph:
                  'The most harmless spell of the enemy is the one that is never used.',
                effects:
                  'Target must be occupied with "channel", whose targeted spell must have mana assigned to it.\n\n' +
                  'Prevents target\'s action and withdraws – or ends, if you spend 1 deniable fate point – the spell targeted by that action.\n\n' +
                  'This spell\'s mana cost is equal to half the predicted potency of the spell being channeled by target.'
              };
            case 'consume':
              return {
                title: 'Consume',
                epigraph:
                  'The spiritual energy can become mana, at the expense of the bearer\'s absorption. However, their consciousness is not immediately gone, and until that occurs it may have some control over the absorber.',
                effects:
                  'Target must be a spirit or tulpa, and their energy must be [less than/equal to] owner\'s base Metoth mana.\n\n' +
                  'Owner restores 1 Metoth mana point per target\'s energy point, which is then ended.\n\n' +
                  'If target is a spirit, in case you then do not spend 1 deniable fate point owner becomes reprepared and possessed.'
              };
            case 'scavenge':
              return {
                title: 'Scavenge',
                epigraph:
                  'Sometimes, finished spells leave residual mana in their environment. This mana is more subtle and volatile than ordinary free mana, but can be reused by channelers capable of sensing it.',
                effects:
                  'At the beginning of this spell\'s flow costs, you must choose 1 withdrawn spell, which is ended at the requesting flow cost end.\n\n' +
                  'When [used/sustained], restores 4 Metoth mana points of owner.\n\n' +
                  'This spell is disused as soon as owner\'s current Metoth mana equals its base mana.'
              };
            case 'quicken':
              return {
                title: 'Quicken',
                epigraph:
                  'Channelers well versed in the knowledge of spellcasting can use their mana to reduce the time of their channelings.',
                effects:
                  'Target must: be a spell of yours suspended or of owner; be in disuse; have mana cost; have channeling flow cost.\n\n' +
                  'Starts a channeling of target in which its flow cost is reduced by 1.\n\n' +
                  'This spell\'s mana cost is: equal to half the mana cost for channeling target; spent at the same time as target\'s mana cost.'
              };
            case 'extend':
              return {
                title: 'Extend',
                epigraph:
                  'Channelers well versed in the knowledge of spellcasting can use their mana to extend the range of their channelings.',
                effects:
                  'Target must: be a spell of yours suspended or of owner; be in disuse; have mana cost; have a range between R1 and R4.\n\n' +
                  'Starts a channeling of target in which its range increases by 1.\n\n' +
                  'This spell\'s mana cost is: equal to half the mana cost for channeling target; spent at the same time as target\'s mana cost.'
              };
            case 'empower':
              return {
                title: 'Empower',
                epigraph:
                  'Channelers well versed in the knowledge of spellcasting can channel potent spells using less mana than usual.',
                effects:
                  'Target must: be a spell of yours suspended or of owner; be in disuse; have mana cost.\n\n' +
                  'Starts a channeling of target in which its potency, once set, is doubled, as well as its persistence cost, if any.\n\n' +
                  'This spell\'s mana cost is: equal to half the mana cost for channeling target; spent at the same time as target\'s mana cost.'
              };
            case 'reflect':
              return {
                title: 'Reflect',
                epigraph:
                  'Spell poles are like coin faces: both can be seen if you switch the perspective.',
                effects:
                  'Target must be occupied with "channel", whose targeted spell must be polar and of an owner\'s path.\n\n' +
                  'Owner starts the channeling of the spell opposite to that being channeled by target, through their Metoth mana and under a mana cost equal to the predicted potency of target\'s spell.\n\n' +
                  'Once the channeling of owner is finished, this spell is ended.'
              };
            case 'strengthness':
              return {
                title: 'Strengthness',
                epigraph:
                  'After the strength of that maceman was amplified, the opponent\'s armor could not absorb very well the next impact from his gada, which, hitting his abdomen, left him nauseated.',
                effects:
                  'Target must not have the maximum amount of strengthened markers, and this spell is disused once that occurs.\n\n' +
                  'When [used/sustained], target: if present, loses 1 weakened marker; otherwise, gains 1 strengthened marker.'
              };
            case 'regeneration':
              return {
                title: 'Regeneration',
                epigraph:
                  'Before the fight, the orc chieftain was assisted by a shaman, who provided his body with hyper-regenerative capabilities. Thus, the injuries he suffered only made him fight more fiercely.',
                effects:
                  'In post-combats, target restores a percentage of their base health, equal to 5% per point of their stamina plus 10% per point of this spell\'s current potency.\n\n' +
                  'The percentage of health to be restored is adjusted to 90% if it exceeds this value.'
              };
            case 'body-cleansing':
              return {
                title: 'Body Cleansing',
                epigraph:
                  'Enothe healers often accompany armies in war operations, safeguarding the health of their officers against illnesses of mundane or magical origin.',
                effects:
                  'Removes from target the conditions "weakened", "unlivened", "diseased" and "possessed", and prevents target from gaining them.'
              };
            case 'growth':
              return {
                title: 'Growth',
                epigraph:
                  'In the past, it was common for gladiators to face dire bears in the arena. These were bears with magically increased size; on four legs, they had a height equivalent to that of 2 adult humans.',
                effects:
                  'Target\'s size must be smaller than large.\n\n' +
                  'Target and their attachments with size change it to the one immediately larger than the current one, undergoing in the process the adjustments related to size changes.\n\n' +
                  'This spell can persist for up to 4 turns, and its minimum mana cost increases by 1 for each attachment of target with size.'
              };
            case 'pain-twist':
              return {
                title: 'Pain Twist',
                epigraph:
                  'In large battles, enothes sometimes flank slaves and war prisoners, to whom they transfer the wounds of combatants returning from the vanguard. When all goes well.',
                effects:
                  'Owner chooses 2 distinct targets, inclusively.\n\n' +
                  'The first target transfers their bloodied markers and physical damage so far suffered in the current combat to the second, which is withdrawn if that damage exceeds their current health.\n\n' +
                  'When used, if owner is not the second target, the opponent can spend 1 deniable fate point to make them be.'
              };
            case 'weakness':
              return {
                title: 'Weakness',
                epigraph:
                  'Afflicted by a spell that weakened his body, the warrior could not resist the poison of the arrow in his arm, which asphyxiated him in a short time.',
                effects:
                  'Target must not have the maximum amount of weakened markers, and this spell is disused once that occurs.\n\n' +
                  'When [used/sustained], target: if present, loses 1 strengthened marker; otherwise, gains 1 weakened marker.'
              };
            case 'decay':
              return {
                title: 'Decay',
                epigraph:
                  'Gloriously equipped, our champion won all his battles, until the one in which a villainous channeler was in the audience. That night, his entire body necrotized, and left us with a dying man in agony.',
                effects:
                  'In post-combats, target loses a percentage of their base health, equal to 55% minus 5% per point of their stamina plus 10% per point of this spell\'s current potency.\n\n' +
                  'The percentage of health to be lost is adjusted to 90% if it exceeds this value.'
              };
            case 'heartstop':
              return {
                title: 'Heartstop',
                epigraph:
                  'After my infiltration into the camp, the captain, shortly after I spotted him, was stricken with a fatal cardiac arrest. His subordinates thought it was a death of natural causes.',
                effects:
                  'Withdraws target.\n\n' +
                  'This spell\'s minimum mana cost is equal to target\'s stamina.'
              };
            case 'shrinkage':
              return {
                title: 'Shrinkage',
                epigraph:
                  'Some human cities use in their toils orcs, brought by expeditions to wildlands. There, it is common for punishments to be applied to an orc while they are shrunk, to soften their reactiveness.',
                effects:
                  'Target\'s size must be larger than small.\n\n' +
                  'Target and their attachments with size change it to the one immediately smaller than the current one, undergoing in the process the adjustments related to size changes.\n\n' +
                  'This spell can persist for up to 4 turns, and its minimum mana cost increases by 1 for each attachment of target with size.'
              };
            case 'barkskin':
              return {
                title: 'Barkskin',
                epigraph:
                  'Gradually, his skin took on a dark brown color, and became wrinkly and dry. At the end of the transformation, it resembled the bark of a tree.',
                effects:
                  'When lower, target changes their natural resistances to: 3 against blunt; 3 against slash; 3 against pierce.\n\n' +
                  'In addition, target\'s natural conductivity becomes 0, and the total amount of fire damage they suffer is doubled before it is inflicted.\n\n' +
                  'This spell clashes with "Ironskin" and "Stoneskin".'
              };
            case 'ironskin':
              return {
                title: 'Ironskin',
                epigraph:
                  'Gradually, his skin took on a silver-gray color, and became smooth and hard. At the end of the transformation, his body seemed to be made of iron.',
                effects:
                  'When lower, target changes their natural resistances to: 2 against blunt; 8 against slash; 5 against pierce.\n\n' +
                  'In addition, target\'s natural conductivity becomes 3, and their garment\'s fire resistances are halved, rounded down.\n\n' +
                  'This spell clashes with "Barkskin" and "Stoneskin".'
              };
            case 'stoneskin':
              return {
                title: 'Stoneskin',
                epigraph:
                  'Gradually, his skin took on a chrome-gray color, and became grainy and stiff. At the end of the transformation, his body looked more like a granite sculpture.',
                effects:
                  'When lower, target changes their natural resistances to: 4 against blunt; 5 against slash; 8 against pierce; 3 against fire.\n\n' +
                  'In addition, target gains 2 penalty points on melee maneuvers, and is withdrawn when, in an attack, they suffer a physical damage greater than half their base health.\n\n' +
                  'This spell clashes with "Barkskin" and "Ironskin".'
              };
            case 'restoration':
              return {
                title: 'Restoration',
                epigraph:
                  'When with enough mana, an enothe is the panacea for damaged equipment.',
                effects:
                  'Target must be a mundane item withdrawn.\n\n' +
                  'Suspends target.\n\n' +
                  'This spell\'s minimum mana cost is equal to 1 plus target\'s size, while converted to: 0 for null; 1 for small; 2 for medium; 3 for large.'
              };
            case 'ruination':
              return {
                title: 'Ruination',
                epigraph:
                  'Enothes can easily ruin an object by altering its molecular structure – making it, for example, more brittle or soft.',
                effects:
                  'Target must be a mundane item in use.\n\n' +
                  'Withdraws target.\n\n' +
                  'This spell\'s channeling is prevented if when in progress target is disused, and its minimum mana cost is equal to 1 plus target\'s size, while converted to: 0 for null; 1 for small; 2 for medium; 3 for large.'
              };
            case 'withering-slash':
              return {
                title: 'Withering Slash',
                epigraph:
                  'After the channeler returned the sword to me, I felt a sinister energy emanating from it. When I touched its edge on a log, the touched area corroded until, in a few seconds, it formed a deep groove.',
                effects:
                  'Target must be able to attack with "cut".\n\n' +
                  'When target inflicts damage with "cut": the defender is withdrawn or, if the attack would already remove them, is ended; this spell is disused.\n\n' +
                  'The opponent can spend 1 undeniable fate point so that, instead of removing its defender, target\'s "cut" attack damage is a critical.'
              };
            case 'fierce-shot':
              return {
                title: 'Fierce Shot',
                epigraph:
                  'As it traveled through the air, the arrow gained speed. When it hit the soldier, it went through his body as if he were without any armor, and only lost strength hundreds of meters later.',
                effects:
                  'Target must be able to attack with "shoot".\n\n' +
                  'The next attack "shoot" from target: adds to its penetration points the extent of its effective range; automatically has a critical damage if its effective range is greater than R2.\n\n' +
                  'This spell is disused after target has attacked with "shoot".'
              };
            case 'sanctuary':
              return {
                title: 'Sanctuary',
                epigraph:
                  'A powerful healing energy circulated through the fort we were in. When the soldiers returned, no matter how bad the condition of the wounded was, within a short time they were all fully healed.',
                effects:
                  'In pre-combats, biotic beings in your field grid restore their health to the base value.'
              };
            case 'abiosphere':
              return {
                title: 'Abiosphere',
                epigraph:
                  'Unbeknown to the occupants, the cantonment had been enveloped in a magical sphere hostile to life. All vitality there was gradually sucked out, and whoever didn\'t get out in time was taken by illness.',
                effects:
                  'In pre-combats, biotic beings in the opponent\'s field grid gain 1 diseased marker per battle turn ended since this spell came into its current use.'
              };
            case 'hypergravity':
              return {
                title: 'Hypergravity',
                epigraph:
                  'I felt a strong pressure against my body, and each new step took more of my effort. All around me, some were struggling to stand, and others were collapsing under the weight of their armor.',
                effects:
                  'For everyone in the field: removes "levitated" condition, and prevents its acquisition; sets agility to 3, when above this value; doubles the weight score from items. ' +
                  'For weight counts adjusted above the limit, removes embedded items and suspends external ones, under this precedence: external, embedded; heavy, medium; implement, garment, weapon.\n\n' +
                  'This spell clashes with "Hypogravity".'
              };
            case 'hypogravity':
              return {
                title: 'Hypogravity',
                epigraph:
                  'As I ran, I realized how easy it was to jump; as I jumped, I realized how easy it was to fly. Soon part of the battle was being fought above ground, over those less fortunate in weight.',
                effects:
                  'In the field, all undead and beasts become levitated, as well as humanoids whose current weight count is up to: 2, for those whose size is small; 1, for those whose size is medium; 0, for those whose size is large.\n\n' +
                  'This spell clashes with "Hypergravity".'
              };
            case 'magical-missile':
              return {
                title: 'Magical Missile',
                epigraph:
                  'The powthe concentrated, and in a short time materialized with his mana blue, pointed projectiles. Propelled by his will, they flew over the battlefield until they plunged towards their targets.',
                effects:
                  'Per mana point spent on this spell\'s channeling, generates 1 attack of 1 point and 3 mana damage points.\n\n' +
                  'Owner, then, shoots each attack at a discrete, but not necessarily distinct target.'
              };
            case 'mage-armor':
              return {
                title: 'Mage Armor',
                epigraph:
                  'I was enveloped in a blue, shimmering aura. Although it would not protect me from a sword strike, I knew that it would dissipate well any mana shot that hit it.',
                effects:
                  'Grants target 4 points of natural mana resistance.'
              };
            case 'mana-disruption':
              return {
                title: 'Mana Disruption',
                epigraph:
                  'When used for warfare, the residual mana in an environment is commonly gathered into an orb of energy, driven by its channeler\'s will, and meant to explode after they stop stabilizing it.',
                effects:
                  'At the beginning of this spell\'s flow costs, you must choose 1 withdrawn spell, which is ended at the requesting flow cost end.\n\n' +
                  'When used, generates 1 attack of 1 point and 4 mana damage points. Each sustaining adds 1 point to this attack.\n\n' +
                  'When disused, the attack is shot at occupants: of target, if this spell was not prevented; of owner\'s card slot, otherwise.'
              };
            case 'energy-wall':
              return {
                title: 'Energy Wall',
                epigraph:
                  'As she circumambulated the camp, the powthe molded with her magic a wall of solid mana. It took an afternoon for this wall to surround the place, but it protected everyone there during the night.',
                effects:
                  'Owner must be in their field grid. This spell affects all card slots: on owner\'s row, if it is B; on owner\'s grid, otherwise.\n\n' +
                  'Between affected and unaffected card slots, for physical beings that are not levitated the following are disabled: magical shots; the actions "attack", "move", "engage", "intercept" and "disengage"; adjustment placements.'
              }
            case 'voltaic-outburst':
              return {
                title: 'Voltaic Outburst',
                epigraph:
                  'The wolves charged at the powthe, who stared at them calmly. As they got within a few feet of the channeler, they were suddenly electrocuted by several lightning bolts that came out of his chain mail.',
                effects:
                  'Target\'s card slot must have at least 1 other occupant, and both must have conductivity.\n\n' +
                  'When used, generates 1 attack of 6 points and 1 shock damage point. Each sustaining increases this attack\'s damage by 1 point.\n\n' +
                  'When disused, if this spell was not prevented its attack is directed to target and all in their card slot with the highest conductivity.'
              }
            case 'charged-aura':
              return {
                title: 'Charged Aura',
                epigraph:
                  'That warrior\'s fellows knew it was not a good idea to fight alongside him. The enemies he faced found out the reason, that shocked them.',
                effects:
                  'In melee combat breaks with target thrown by attacks whose range is less than M5, after assigning its attack points its other participant suffers 1 attack of 1 point and shock damage equal to the combat break\'s attack points minus 2.\n\n' +
                  'If this spell\'s damage stuns its target, the combat break is finished and: if that target has initiated it, the attack is prevented; otherwise, all attack points are inflicted.'
              }
            case 'thunder-strike':
              return {
                title: 'Thunder Strike',
                epigraph:
                  'The captain was motivating us from the podium, under a clear sky. Then, a sudden flash blinded us, and a thunderous noise deafened us; when we recovered, we saw his toasted body, lying on the ground.',
                effects:
                  '1 attack of 5 points and 8 shock damage points is shot at the occupant of target with the highest conductivity, or, among these, at the first one who occupied target.\n\n' +
                  'If the conductivity of the target of this attack: is 0, the attack is negated; is 1, their player can spend 1 undeniable fate point to negate the attack.'
              }
            case 'thunderstorm':
              return {
                title: 'Thunderstorm',
                epigraph:
                  'The enemy army was coming towards our troops, when a bolt of lightning struck one of their soldiers. And again. And again. And again. Before the battle began, most of those soldiers had already fled.',
                effects:
                  'When used, this spell reproduces the effect of "Thunder Strike", with the difference that its attack has 5 points and 6 shock damage points.\n\n' +
                  'Each sustaining repeats this reproduction, but owner can differ the target card slot.'
              }
            case 'whirlwind':
              return {
                title: 'Whirlwind',
                epigraph:
                  'Well, I made a whirlwind nearby, and led it into the center of the battle. And it ended the fight, as you wanted; it\'s not my fault to where its winds took some of ours.',
                effects:
                  'Target must be an engagement zone.\n\n' +
                  'Target\'s occupants are exhausted, and you can move each one to [engagement zones/their player\'s unoccupied card slots] that are encompassed by a range of ranged scope and maximum extension equal to the mana spent on this spell\'s channeling minus 1. ' +
                  'Per occupant you move, the opponent can spend 1 undeniable fate point to move another, under equal restrictions.'
              }
            case 'air-cocoon':
              return {
                title: 'Air Cocoon',
                epigraph:
                  'Strong streams of air surrounded him, and enveloped his body in an almost palpable sphere. This sphere followed his steps – as if orbiting him –, and easily deflected incoming arrows.',
                effects:
                  'During this spell\'s use, target cannot [attack with/be targeted by] "shoot" and "throw".'
              }
            case 'miasma':
              return {
                title: 'Miasma',
                epigraph:
                  'Some describe it as exuding a faint putrid smell, but most only realize there is something wrong with the air they breathe when it is too late.',
                effects:
                  'In combats, biotic beings gain 1 diseased marker at the end of every 5 segments during which they are in target.'
              }
            case 'auspicious-winds':
              return {
                title: 'Auspicious Winds',
                epigraph:
                  'The wind itself marches with us toward battle, and propels our troops and arrows to victory.',
                effects:
                  'During this spell\'s use: the range of the attacks "shoot" of your troops\' increases by 1, up to R5; the opponent\'s troops cannot attack with "shoot" and "throw".\n\n' +
                  'This spell clashes with any spell of the same title, and withdraws "Miasma" cards in use from the opponent as soon as their current potency is equal to or less than this spell\'s usage cost.'
              }
            case 'flaming-darts':
              return {
                title: 'Flaming Darts',
                epigraph:
                  'Distracted by the fight, the soldier was unable to prevent the fire from the projectile that had hit him from spreading across his flank. As he tried to put it out, his opponent fatally speared him.',
                effects:
                  'Per mana point spent on this spell\'s channeling, generates 1 attack of 1 point and 3 fire damage points.\n\n' +
                  'Owner, then, shoots each attack at a discrete, but not necessarily distinct target.'
              }
            case 'fire-ring':
              return {
                title: 'Fire Ring',
                epigraph:
                  'The goblin thought he would be able to flee after his sneak attack, but he had to halt after flames of magical fire erupted around him, surrounding him until his enemies closed in.',
                effects:
                  'If not levitated, disables for target the actions "retreat", "engage", "intercept" and "disengage". Between target and other physical beings, disables the action “attack” for those not levitated.\n\n' +
                  'Aside from ranged attacks, beings without will or with fire resistance can still commit these actions, after suffering 1 attack of 10 points and 2 fire damage points when they commit the first. Moreover, if that committer is target, this spell is disused.'
              }
            case 'fireball':
              return {
                title: 'Fireball',
                epigraph:
                  'The air ignited in a magical fire, which grew by burning oxygen, and in the form of a spinning ball. Hard to contain, this ball exploded before hitting its target, but set everyone nearby on fire.',
                effects:
                  '1 attack of 2 points and 5 fire damage points is shot at the physical beings in target. As attack points, the extension of this spell\'s effective range is added to this shot.\n\n' +
                  'You can spend 1 deniable fate point to have this spell change its target to a physical being and its damage points to 8.'
              }
            case 'fiery-rain':
              return {
                title: 'Fiery Rain',
                epigraph:
                  'Clouds from hell loomed over the battlefield, and showered everyone with drops of fire. A conflagration of bodies formed, whose crackling no scream could muffle. And then, there was only silence.',
                effects:
                  'When used, 1 attack of 6 points and 1 fire damage point is for 5 segments shot at all physical beings in the field.\n\n' +
                  'Each sustaining extends this spell\'s effect by 1 segment.\n\n' +
                  'This spell clashes with any spell of the same title.'
              }
            case 'earth-grip':
              return {
                title: 'Earth Grip',
                epigraph:
                  'The ogre thought he had her cornered, but as he advanced towards the powthe, his feet sank into the earth. As he tried to free them, the channeler, smiling, wished him good luck before leaving.',
                effects:
                  'Target must not be a salamander, and this spell has no effect if they are levitated.\n\n' +
                  'Target cannot: spend their agility; become levitated; commit "engage", "intercept", "disengage", "relocate", "retreat" and – for melee attacks – "attack".'
              }
            case 'earth-den':
              return {
                title: 'Earth Den',
                epigraph:
                  'Beneath our feet, the enemy hides. The coward has shaped the earth to burrow into a shelter, but his magic cannot persist for much longer. At some point, he will have to come up.',
                effects:
                  'Target must be owner and be in the rearguard.\n\n' +
                  'In battles, target: for adjustment placements, is treated as an astral being; cannot be the direct target of actions; is not affected by attacks; can only commit "channel" – in which can only target spells whose direct target is null or a spell –, "sustain", "summon", "handle", "retreat" and "abort".'
              }
            case 'fissure':
              return {
                title: 'Fissure',
                epigraph:
                  'Where until recently the ground was smooth and stiff, a crack of great proportions swallowed him, and buried his body in the depths of the earth.',
                effects:
                  'This spell has no effect if target is levitated.\n\n' +
                  'If able, target spends 2 agility points; otherwise, they are withdrawn.\n\n' +
                  'You can spend 1 deniable fate point so that, instead, target is withdrawn if they are exhausted.'
              }
            case 'earthquake':
              return {
                title: 'Earthquake',
                epigraph:
                  'Suddenly an earthquake broke out on the battlefield. For a long moment, everyone was forced to stop gladiating to give it their due attention, willingly or not.',
                effects:
                  'During this spell\'s use, all physical beings in the field that are not levitated become incapacitated.\n\n' +
                  'This spell clashes with any spell of the same title.'
              }
            case 'telepathy':
              return {
                title: 'Telepathy',
                epigraph:
                  'The thought of another comes to me as a strong intuition, which uses my own thoughts to conceive its meaning.',
                effects:
                  'This spell has no effect while target\'s will is greater than owner\'s.\n\n' +
                  'During this spell\'s use, every dedicated action chosen for target to commit is declared to you, and takes 2 segments to start.\n\n' +
                  'If owner is projected, channeling this spell is a partial action, with G1 range.'
              }
            case 'liveliness':
              return {
                title: 'Liveliness',
                epigraph:
                  'The vivacity of spirit is reflected in a strong mental grounding, and in a willingness to perform every act with promptness.',
                effects:
                  'Target must not have the maximum amount of enlivened markers, and this spell is disused once that occurs.\n\n' +
                  'When [used/sustained], target: if present, loses 1 unlivened marker; otherwise, gains 1 enlivened marker.\n\n' +
                  'If owner is projected, channeling this spell is a partial action, with G1 range.'
              }
            case 'bravery':
              return {
                title: 'Bravery',
                epigraph:
                  'The magic of vothes is usually the best motivational resource for making soldiers eager to fight to the death.',
                effects:
                  'Target must not have the maximum amount of emboldened markers, and this spell is disused once that occurs.\n\n' +
                  'When [used/sustained], target gains 1 emboldened marker.\n\n' +
                  'If owner is projected, channeling this spell is a partial action, with G1 range.'
              }
            case 'awe':
              return {
                title: 'Awe',
                epigraph:
                  'Vothes can bestow even the meanest of creatures with a strong aura of sublimity, so that those around them feel an urge to revere their presence.',
                effects:
                  'Target must not have the maximum amount of awed markers.\n\n' +
                  'When used and in pre-combats, target gains 2 awed markers per point of this spell\'s current potency. The amount of markers is adjusted synchronously with the potency.\n\n' +
                  'This spells clashes with "Fear". In addition, if owner is projected, channeling it is a partial action, with G1 range.'
              }
            case 'inspiration':
              return {
                title: 'Inspiration',
                epigraph:
                  'When one is devoted to an activity, they find in itself all the motivation they need to keep doing it.',
                effects:
                  'Target must be exhausted.\n\n' +
                  'When target\'s will equals at least 10 minus this spell\'s sustaining amount in its current use, they become reprepared, and this spell is disused.\n\n' +
                  'If owner is projected, channeling this spell is a partial action, with G1 range.'
              }
            case 'unliveliness':
              return {
                title: 'Unliveliness',
                epigraph:
                  'Life is futile, and I know that you feel the burden of yours on your shoulders. But you don\'t have to keep dragging it on; let go of that fight, for you will only reach peace by going after your rest.',
                effects:
                  'Target must not have the maximum amount of unlivened markers, and this spell is disused once that occurs.\n\n' +
                  'When [used/sustained], target: if present, loses 1 enlivened marker; otherwise, gains 1 unlivened marker.\n\n' +
                  'If owner is projected, channeling this spell is a partial action, with G1 range.'
              }
            case 'rage':
              return {
                title: 'Rage',
                epigraph:
                  'Love and pity do you no good when your goal is to eliminate the enemy. If you are not striving for this, you are not working in your fullest potential.',
                effects:
                  'Target must not have the maximum amount of enraged markers, and this spell is disused once that occurs.\n\n' +
                  'When [used/sustained], target gains 1 enraged marker.\n\n' +
                  'If owner is projected, channeling this spell is a partial action, with G1 range.'
              }
            case 'fear':
              return {
                title: 'Fear',
                epigraph:
                  'Wherever the old wanderer went, a sense of doom accompanied him. In his travels, he needed no other company for delinquents to leave him alone.',
                effects:
                  'Target must not have the maximum amount of feared markers.\n\n' +
                  'When used and in pre-combats, target gains 2 feared markers per point of this spell\'s current potency. The amount of markers is adjusted synchronously with the potency.\n\n' +
                  'This spells clashes with "Awe". In addition, if owner is projected, channeling it is a partial action, with G1 range.'
              }
            case 'submission':
              return {
                title: 'Submission',
                epigraph:
                  'The majority, poorly capable of thinking for themselves, lead a life subservient to the ideas and desires of others. Therefore, let us make good use of these people, directing them to the right cause.',
                effects:
                  'Aborts target\'s actions, and occupies them during this spell\'s use.\n\n' +
                  'When target\'s will equals at most 1 plus this spell\'s sustaining amount in its current use, they become possessed, and this spell is disused.\n\n' +
                  'If owner is projected, channeling this spell is a partial action, with G1 range.'
              }
            case 'astral-projection':
              return {
                title: 'Astral Projection',
                epigraph:
                  'The material plane is just one of many in the universe. The others, collectively called the astral, contain realities little understood, but accessible by consciousnesses outside a physical body.',
                effects:
                  'Target must be owner.\n\n' +
                  'When sustained, this spell is disused, and owner becomes reprepared and projected.'
              }
            case 'akashic-borrowing':
              return {
                title: 'Akashic Borrowing',
                epigraph:
                  'It\'s said that, in the astral depths, a library has the history of every particle in the universe. On each visit, it\'s possible to see a bit of the past and future, and borrow part of the experiences.',
                effects:
                  'Owner must be projected.\n\n' +
                  'Owner starts the channeling of any unlinked spell – chosen by you – that they meet the requirements for.'
              }
            case 'cosmoenergy':
              return {
                title: 'Cosmoenergy',
                epigraph:
                  'Those who align themselves with the vibrations of the universe are always satiated by its energy.',
                effects:
                  'Target must be owner, be projected, and have positive polarity in Voth.\n\n' +
                  'When [used/sustained], target restores 2 energy points.\n\n' +
                  'This spell is a partial action, and is disused after restoring a total energy amount equal to half owner\'s base mana in Voth.'
              }
            case 'body-takeover':
              return {
                title: 'Body Takeover',
                epigraph:
                  'The physical body is a vehicle for the interaction of a consciousness with the material plane. The unscrupulous to jettison consciousnesses discouraged to fight for theirs dispose of many to drive.',
                effects:
                  'Owner must be projected.\n\n' +
                  'This spell is like the action "possess", with these differences: the energy spent to use it equals the assigned mana; when used, target occupies the card slot of owner, who is suspended and is inactivable during its use; target is possessed in pre-combats.\n\n' +
                  'This spell\'s minimum mana cost is equal to target\'s stamina.'
              }
            case 'nature-call':
              return {
                title: 'Nature Call',
                epigraph:
                  'The sanctuary had been enchanted to be guarded by wolves in its forest. Whoever pilgrimaged there would find a pack settled, which, however, was only hostile to thieves, vandals, hunters and the like.',
                effects:
                  'In pre-combats, you choose 1 of 3 options: 1 bear, 3 wolves or 1 swarm. This spell summons the chosen option to an engagement zone also chosen by you.'
              }
            case 'celestial-appeal':
              return {
                title: 'Celestial Appeal',
                epigraph:
                  'Many pray for celestial help, but the answer comes only to those whose cause is pure, and whose magical power is remarkable.',
                effects:
                  'Owner must have positive polarity in Voth.\n\n' +
                  'In redeployments, it is enabled for your channelers with at least 3 positive levels in Voth and no active angel the option "angel" in the action "summon".\n\n' +
                  'This spell, whether in use or not, is ended after you use a negative spell.'
              }
            case 'abyssal-evocation':
              return {
                title: 'Abyssal Evocation',
                epigraph:
                  'After being conjured through dark rituals, demons often serve their conjurer with solicitude, as they know that this subordination continues in the afterlife, but with them having power to reverse it.',
                effects:
                  'Owner must have negative polarity in Voth.\n\n' +
                  'In redeployments, it is enabled for your channelers with at least 2 negative levels in Voth the option "demon" in the action "summon". This option is disabled for one while they have 1 active demon per 2 levels in Voth.'
              }
            case 'macabre-communion':
              return {
                title: 'Macabre Communion',
                epigraph:
                  'Those who control both the matter and the mind have little difficulty in enlisting the service of the dead. The ones who pave battlefields are usually a cheap and appreciated labor force.',
                effects:
                  'Owner must have at least 1 level in Enoth.\n\n' +
                  'In pre-combats, per humanoid of yours withdrawn, this spell summons 1 undead token times half owner\'s level in Enoth, which you then distribute into engagement zones chosen by you.'
              }
            case 'pyrotic-animation':
              return {
                title: 'Pyrotic Animation',
                epigraph:
                  'Fire is a reckless destructive energy. However, vothes can grant it some volition, so as to guide it about what to destroy.',
                effects:
                  'Owner must have at least 1 level in Powth.\n\n' +
                  'In redeployments, it is enabled for your powthe channelers with at least 2 levels in Voth the option "golden salamander" in the action "summon". In addition, for those with also negative polarity in Voth the option "indigo salamander" is enabled. ' +
                  'This spell\'s options are disabled for one while they have 1 active salamander per 2 levels in Voth.'
              }
            case 'the-champion':
              return {
                title: 'The Champion',
                epigraph:
                  'Foi-lhe dada uma coroa, e ele saiu vencendo, e para vencer.',
                effects:
                  'Alvo deve ser uma criatura tua.\n\n' +
                  'Se feitos por ou contra alvo, atos para os quais possas gastar pontos de destino os usam automática e gratuitamente. Porém, alvo não pode ser suspenso, e sua remoção te derrota.\n\n' +
                  'O custo de mana mínimo desta magia aumenta em 2 por combate após o primeiro, até ser igual a seu custo máximo.'
              }
            case 'the-seeker':
              return {
                title: 'The Seeker',
                epigraph:
                  'Nossas aspirações nos movem, e o destino eventualmente favorece os que continuam em seu encalço.',
                effects:
                  'Em pré-combates, se alvo estiver ativo e sem um aspirado, ele escolhe 1 ente ativo adversário para o ser, até a inativação deste.\n\n' +
                  'Quando aplicável, atos de alvo contra o aspirado ou contra seus pertences usam automática e gratuitamente pontos de destino.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 3 por ponto de destino que o jogador de alvo gaste via ele, até ser igual a 3.'
              }
            case 'the-prey':
              return {
                title: 'The Prey',
                epigraph:
                  'Ah, esse teu cheiro de medo...',
                effects:
                  'Para atos contra alvo ou contra seus pertences, seu jogador não pode gastar pontos de destino.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 3 por ponto de destino que o jogador de alvo gaste via ele, até ser igual a 3.'
              }
            case 'the-ruler':
              return {
                title: 'The Ruler',
                epigraph:
                  'É mais fácil ser reputado como líder ao, primeiro, portar-se como um.',
                effects:
                  'Alvo deve ser uma criatura tua.\n\n' +
                  'Enquanto alvo estiver ativo, teu comandante: não te derrota se inativo; é considerado criatura ante a ação "recuar". Enquanto teu comandante estiver inativo, alvo não pode acionar "recuar".\n\n' +
                  'O custo de mana mínimo desta magia diminui em 2 por combate durante o que alvo esteve sempre ativo, até ser igual a 2.'
              }
            case 'the-hoard':
              return {
                title: 'The Hoard',
                epigraph:
                  'Não existe excesso de riqueza para quem pode enriquecer.',
                effects:
                  'Converte para transitivos teus pontos de destino intransitivos atuais e futuros.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 2 por ponto de destino atual teu, até ser igual a 4.\n\n' +
                  'A canalização desta magia é impedida caso em seu andamento seu custo de mana mínimo ultrapasse o mana a ser gasto.'
              }
            case 'the-idol':
              return {
                title: 'The Idol',
                epigraph:
                  'Quem não vê um criador diretamente o encontra em suas obras.',
                effects:
                  'Em pré-combates, ganhas 1 ponto de destino transitivo por relíquia tua que estiver suspensa.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 4 por combate durante o que ao menos 1 relíquia tua esteve sempre suspensa, até ser igual a 4.'
              }
            case 'the-host':
              return {
                title: 'The Host',
                epigraph:
                  'O sacrifício de nossos servos é um catalisador para bênçãos sombrias.',
                effects:
                  'Ganhas 1 ponto de destino transitivo assim que um ente de baralho teu for afastado, de modo também retroativo.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 2 por ente de baralho teu que tenha sido afastado, até ser igual a 4.'
              }
            case 'the-spring':
              return {
                title: 'The Spring',
                epigraph:
                  'Um tempo é bom quando o passamos com sorrisos e alento.',
                effects:
                  'Em pré-combates, ganhas 2 pontos de destino intransitivos.\n\n' +
                  'Esta magia disputa com "O Inverno", enquanto em uso pelo oponente.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 3 por ponto de destino que gastes no combate atual, até ser igual a 3.'
              }
            case 'the-winter':
              return {
                title: 'The Winter',
                epigraph:
                  'Os que não tomam providências para a chegada do inverno morrem de frio e fome.',
                effects:
                  'O oponente não ganha mais pontos de destino.\n\n' +
                  'Esta magia disputa com "A Primavera", enquanto em uso pelo oponente.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 3 por ponto de destino que o oponente gaste no combate atual, até ser igual a 3.'
              }
            case 'the-chalice':
              return {
                title: 'The Chalice',
                epigraph:
                  'Deste cálice transborda mana divino; quem o beber será abençoado em suas mais primorosas magias.',
                effects:
                  'Imediatamente ganhas 1 ponto de destino intransitivo a cada 2 pontos de mana gastos para uma mesma canalização ou sustentação.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 1 a cada 2 pontos de mana gastos para uma mesma canalização ou sustentação, até ser igual a 5.'
              }
            case 'the-genie':
              return {
                title: 'The Genie',
                epigraph:
                  'Para que limitares teus desejos quando podes desejar mais desejos.',
                effects:
                  '1 vez por pré-combate, podes gastar 1 ponto de destino incontestável para ou desusares 1 magia tua em uso ou suspenderes 1 magia tua afastada.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 2 por magia que uses – repetidamente ou não –, até ser igual a 5.'
              }
            case 'the-void':
              return {
                title: 'The Void',
                epigraph:
                  'Onde há vácuo, não há nada mais.',
                effects:
                  'O oponente deve gastar 1 ponto de destino incontestável para usar cada magia sua, do contrário sua canalização é impedida ao fim de seu custo de fluxo.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 2 por magia que o oponente use – repetidamente ou não –, até ser igual a 5.'
              }
            case 'the-feast':
              return {
                title: 'The Feast',
                epigraph:
                  'A fortuna sorri para nós, e nos abarrota de fartura. Aproveitemos todo meu vinho, pois hoje ele não há de acabar.',
                effects:
                  'Em paradas de destino, podes gastar 1 ponto de destino extra para negar uma contestação, em resposta a ela.\n\n' +
                  'Porém, se o oponente tiver uma magia de mesmo título em uso, ele pode, então, recontestar a parada, via outro ponto de destino.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 2 por parada de destino resolvida em teu favor, até ser igual a 2.'
              }
            case 'the-beast':
              return {
                title: 'The Beast',
                epigraph:
                  'Há uma fera no escuro, à espreita. Ninguém nunca quer a encontrar, mas otimismo é inútil: ela está sempre faminta.',
                effects:
                  '1 vez por pós-combate, afastas 1 ente suspenso. O oponente pode gastar 1 ponto de destino contestável para negar esse ato.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 2 por ente do oponente que esteja atualmente suspenso, até ser igual a 2.\n\n' +
                  'A canalização desta magia é impedida caso em seu andamento seu custo de mana mínimo ultrapasse o mana a ser gasto.'
              }
            case 'the-gate':
              return {
                title: 'The Gate',
                epigraph:
                  'Ninguém passa pelos portões da vida sem a aprovação do destino.',
                effects:
                  'Em combates e remobilizações, o oponente deve gastar 1 ponto de destino como custo para acionar "mobilizar". Esse ponto é: sendo a ação viável a apenas 1 ente, incontestável; do contrário, contestável, em que, caso contestes, escolhes seu acionante.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 2 por ações "mobilizar" e "recuar" do oponente em combates e remobilizações, até ser igual a 4.'
              }
            case 'the-castle':
              return {
                title: 'The Castle',
                epigraph:
                  'Em minha fortaleza os justos encontram abrigo, e os vis, a muralha.',
                effects:
                  '1 vez por parada de combate defensiva tua, podes gastar 1 ponto de destino incontestável para que o defensor ganhe 3 pontos de bônus de defesa.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 2 por parada de combate lançada pelo oponente, até ser igual a 4.'
              }
            case 'the-dungeon':
              return {
                title: 'The Dungeon',
                epigraph:
                  'Todo guerreiro é um prisioneiro, a transitar por celas enquanto cumpre a pena da guerra.',
                effects:
                  'Em combates e remobilizações, o oponente deve gastar 1 ponto de destino como custo para acionar "posicionar". Esse ponto é: se com apenas 1 alvo possível à ação, incontestável; do contrário, contestável, em que, caso contestes, escolhes o alvo da ação.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 2 por ações "posicionar" do oponente em combates e remobilizações, até ser igual a 4.'
              }
            case 'the-plot':
              return {
                title: 'The Plot',
                epigraph:
                  'Personagens fictícios são movidos pelos eventos de um narrador; personagens reais, pelos de um canalizador.',
                effects:
                  'Quando maior, a potência desta magia substitui a potência de tuas magias permanentes em uso atuais e futuras.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 5 por magia permanente atualmente em uso por ti, até ser igual a 5.\n\n' +
                  'A canalização desta magia é impedida caso em seu andamento seu custo de mana mínimo ultrapasse o mana a ser gasto.'
              }
            case 'the-vision':
              return {
                title: 'The Vision',
                epigraph:
                  'Às vezes, alguns são abduzidos por uma imaginação tão real que se questiona se o captor foi o tempo.',
                effects:
                  'Retrocede o combate atual em 5 segmentos, ou, na falta disso, até seu início.\n\n' +
                  'Na nova resolução dos segmentos retrocedidos, são: suprimidos efeitos de "Poção do Alerta"; desabilitados usos desta magia.\n\n' +
                  'Após usada, esta magia é findada.'
              }
            case 'the-truce':
              return {
                title: 'The Truce',
                epigraph:
                  'Na paz encontramos tempo para planejar novas operações de guerra.',
                effects:
                  'No pós-combate posterior ao uso, conclui seu turno e: suspende tropas; remove fichas, e manas vinculados a casas e ativos; restaura para o valor base estatísticas de cartas não removidas. ' +
                  'Então, em ordem lança: uma mobilização; uma alocação; o próximo turno da batalha. Após usada, esta magia é findada.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 2 por tropa que tenhas a mais que o oponente, até ser igual a 2.'
              }
            case 'the-lure':
              return {
                title: 'The Lure',
                epigraph:
                  'Os que se apressam em sua investida são os mais suscetíveis a tropeçarem de encontro ao inimigo.',
                effects:
                  'Enquanto ocorrido durante os últimos 5 segmentos do combate atual: suspende teus entes e equipamentos afastados, e restaura para o valor base suas estatísticas; reativa tuas magias afastadas. ' +
                  'Após usada, esta magia é findada, e outros usos de si são desabilitados durante os próximos 5 segmentos.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 2 por tropa que o oponente tenha a mais que ti, até ser igual a 2.'
              }
            case 'the-end':
              return {
                title: 'The End',
                epigraph:
                  'Quando as preces são feitas por um faothe, a vitória chega por meios que o destino foi coagido a trazer.',
                effects:
                  'Conclui a rodada, e define seu vencedor como o jogador que tiver mais pontos de destino no momento da conclusão.\n\n' +
                  'Se ambos os jogadores tiverem a mesma quantidade de pontos de destino, um empate é computado.\n\n' +
                  'O custo de mana mínimo desta magia diminui em 2 por combate após o primeiro, até ser igual a 2.'
              }
          }
        } )() );

        // Define designação completa da carta
        cardData.fullDesignation = cardData.title;
      }
    }

    // Atribui à carta passada seus dados de localização
    cards.setData = function ( card ) {
      // Identificadores
      var cardData = this.getData( card );

      // Atribuição do título e do subtítulo
      for( let property of [ 'title', 'subtitle' ] ) card.content.designation[ property ] = cardData[ property ];

      // Atribuição da designação completa
      card.content.designation.full = cardData.fullDesignation;

      // Atribuição da epígrafe
      card.content.epigraph = cardData.epigraph;

      // Atribuição da descrição do efeito, quando existente
      card.content.effects.description = cardData.effects ?? '';

      // Para comandantes, caso existam restrições especiais, atribui sua descrição
      if( cardData.creaturesConstraint ) card.content.stats.command.scopes.creature.total.constraint.description = cardData.creaturesConstraint;
    }

    // Retorna dados de localização da característica passada
    cards.getTrait = function ( traitName ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( typeof traitName == 'string' );

      // Identifica característica alvo
      switch( traitName ) {
        case 'social-mixing':
          return {
            title: 'Social Mixing',
            description:
              'In command scopes, the maximum commandable humans, when above 0, increases by 1 for each other commandable race whose current amount of creatures in the main deck is above the minimum by 1, 3, and 5.'
          };
        case 'tactical-flexibility':
          return {
            title: 'Tactical Flexibility',
            description:
              'In redeployments and by parity, the first 2 full actions committed through humans are converted to free.'
          };
        case 'raging-surge':
          return {
            title: 'Raging Surge',
            description:
              'Orcs gain 1 emboldened marker, 1 enraged marker and 1 free attack per 8 damage points they suffer from a single attack. Free attacks gained in this way are made at the end of the attack that generated them and have a discrete target, chosen by the orc\'s player.'
          };
        case 'powerful-shots':
          return {
            title: 'Powerful Shots',
            description:
              'The range of "shoot" attacks from bows and slings in use by orcs increases by 1, up to R5.'
          };
        case 'arcane-mastery':
          return {
            title: 'Arcane Mastery',
            description:
              'When building decks, the price of spells is reduced by 5 coins per level in their path held by elves in the target deck, up to a maximum reduction of 60 coins per path or a minimum price of 5 coins.'
          };
        case 'dexterous-wielding':
          return {
            title: 'Dexterous Wielding',
            description:
              'Elves do not suffer any wielding penalties.'
          };
        case 'ingenious-craftsmanship':
          return {
            title: 'Ingenious Craftsmanship',
            description:
              'When building decks, the price of items is reduced by 5 coins per experience level held by dwarves in the target deck, up to a maximum reduction of 60 coins or a minimum price of 5 coins.'
          };
        case 'antimagic-essence':
          return {
            title: 'Antimagic Essence',
            description:
              'Dwarves cannot be directly targeted by [Enoth/Voth] spells whose potency is less than 6.'
          };
        case 'restless-scouting':
          return {
            title: 'Restless Scouting',
            description:
              'In deployments, it is enabled for each active halfling the full and single action "relocate", whose effect is as in redeployments.'
          };
        case 'blessed-fate':
          return {
            title: 'Blessed Fate',
            description:
              'In battle turns, the first fate point used through each halfling is free, and can be used even when their player has no fate points.'
          };
        case 'inbreed-magic':
          return {
            title: 'Inbreed Magic',
            description:
              'Spells activated by gnomes become suspended after they are disused, or after their channeling is interrupted.'
          };
        case 'voth-aptitude':
          return {
            title: 'Voth Aptitude',
            description:
              'Voth spells channeled by gnomes gain automatically and for free the effect of "Empower", a spell that, thus, does not affect them.'
          };
        case 'timely-ambush':
          return {
            title: 'Timely Ambush',
            description:
              'In combats, each suspended goblin also generates 1 move. While suspended, they can only commit the partial action "deploy", whose effect is as in redeployments, with the difference that its target must be an occupied engagement zone.'
          };
        case 'slippery-retreat':
          return {
            title: 'Slippery Retreat',
            description:
              'In combats, it is enabled for each active goblin creature the full action "retreat", whose effect is as in redeployments, with the difference that the action can also be committed in engagement zones controlled by the committer\'s player.'
          };
        case 'slow-pace':
          return {
            title: 'Slow Pace',
            description:
              'Ogres cannot commit "intercept", and the flow cost of their actions "engage" and "disengage" is equal to 4.'
          };
        case 'fighting-readiness':
          return {
            title: 'Fighting Readiness',
            description:
              'While an ogre is in a disputed engagement zone, the commitment of their melee attacks through the full action "attack" is converted to partial.'
          };
      }
    }
  }
} )();
