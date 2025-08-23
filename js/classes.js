// Additional class details data
const CLASS_DETAILS = {
  "Warrior": { "Damage Dice": "D8", "Recovery Dice": "D10", "Speed Modifier": "+1", "Skills by Level": { "1": "3.0", "4": "1.0", "7": "1.0", "10": "1.0", "13": "1.0", "16": "1.0", "19": "1.0", "20": "1.0" } },
  "Knight": { "Damage Dice": "D8", "Recovery Dice": "D10", "Speed Modifier": "+1", "Skills by Level": { "1": "3.0", "4": "1.0", "7": "1.0", "10": "1.0", "13": "1.0", "16": "1.0", "19": "1.0", "20": "1.0" } },
  "Berserker": { "Damage Dice": "D8", "Recovery Dice": "D10", "Speed Modifier": "0", "Skills by Level": { "1": "3.0", "4": "1.0", "7": "1.0", "10": "1.0", "13": "1.0", "16": "1.0", "19": "1.0", "20": "1.0" } },
  "Gladiator": { "Damage Dice": "D10", "Recovery Dice": "D10", "Speed Modifier": "-1", "Skills by Level": { "1": "3.0", "4": "1.0", "7": "1.0", "10": "1.0", "13": "1.0", "16": "1.0", "19": "1.0", "20": "1.0" } },
  "Samurai": { "Damage Dice": "D8", "Recovery Dice": "D10", "Speed Modifier": "+1", "Skills by Level": { "1": "5.0", "3": "1.0", "5": "1.0", "7": "1.0", "9": "1.0", "11": "1.0", "13": "1.0", "15": "1.0", "17": "1.0", "19": "1.0", "20": "1.0" } },
  "Martial Artist": { "Damage Dice": "D8", "Recovery Dice": "D10", "Speed Modifier": "+1", "Skills by Level": { "1": "3.0", "4": "1.0", "7": "1.0", "10": "1.0", "13": "1.0", "16": "1.0", "19": "1.0", "20": "1.0" } },
  "Battle Mage": { "Damage Dice": "D6", "Recovery Dice": "D10", "Speed Modifier": "+1", "Skills by Level": { "1": "5+5 Utility Spells", "3": "1", "5": "1", "7": "1", "9": "1", "10": "1", "11": "1", "13": "1", "14": "1", "15": "1", "17": "1", "18": "1", "19": "1", "20": "1" } },
  "Mage": { "Damage Dice": "D4", "Recovery Dice": "D8", "Speed Modifier": "0", "Skills by Level": { "1": "5.0", "3": "1.0", "5": "1.0", "7": "1.0", "9": "1.0", "10": "1.0", "11": "1.0", "13": "1.0", "14": "1.0", "15": "1.0", "17": "1.0", "18": "1.0", "19": "1.0", "20": "1.0" } },
  "Sorcerer": { "Damage Dice": "D4", "Recovery Dice": "D8", "Speed Modifier": "0", "Skills by Level": { "1": "5.0", "3": "1.0", "5": "1.0", "7": "1.0", "9": "1.0", "10": "1.0", "11": "1.0", "13": "1.0", "14": "1.0", "15": "1.0", "17": "1.0", "18": "1.0", "19": "1.0", "20": "1.0" } },
  "Wizard": { "Damage Dice": "D4", "Recovery Dice": "D8", "Speed Modifier": "0", "Skills by Level": { "1": "5.0", "3": "1.0", "5": "1.0", "7": "1.0", "9": "1.0", "10": "1.0", "11": "1.0", "13": "1.0", "14": "1.0", "15": "1.0", "17": "1.0", "18": "1.0", "19": "1.0", "20": "1.0" } },
  "Warlock": { "Damage Dice": "D4", "Recovery Dice": "D8", "Speed Modifier": "0", "Skills by Level": { "1": "5.0", "3": "1.0", "5": "1.0", "7": "1.0", "9": "1.0", "10": "1.0", "11": "1.0", "13": "1.0", "14": "1.0", "15": "1.0", "17": "1.0", "18": "1.0", "19": "1.0", "20": "1.0" } },
  "Necromancer": { "Damage Dice": "D4", "Recovery Dice": "D8", "Speed Modifier": "0", "Skills by Level": { "1": "5.0", "3": "1.0", "5": "1.0", "7": "1.0", "9": "1.0", "10": "1.0", "11": "1.0", "13": "1.0", "14": "1.0", "15": "1.0", "17": "1.0", "18": "1.0", "19": "1.0", "20": "1.0" } },
  "Guardian": { "Damage Dice": "D6", "Recovery Dice": "D8", "Speed Modifier": "0", "Skills by Level": { "1": "5.0", "3": "1.0", "5": "1.0", "7": "1.0", "9": "1.0", "10": "1.0", "11": "1.0", "13": "1.0", "14": "1.0", "15": "1.0", "17": "1.0", "18": "1.0", "19": "1.0", "20": "1.0" } },
  "Summoner": { "Damage Dice": "D4", "Recovery Dice": "D8", "Speed Modifier": "0", "Skills by Level": { "1": "5.0", "3": "1.0", "5": "1.0", "7": "1.0", "9": "1.0", "10": "1.0", "11": "1.0", "13": "1.0", "14": "1.0", "15": "1.0", "17": "1.0", "18": "1.0", "19": "1.0", "20": "1.0" } },
  "Cleric": { "Damage Dice": "D4", "Recovery Dice": "D8", "Speed Modifier": "0", "Skills by Level": { "1": "5.0", "3": "1.0", "5": "1.0", "7": "1.0", "9": "1.0", "10": "1.0", "11": "1.0", "13": "1.0", "14": "1.0", "15": "1.0", "17": "1.0", "18": "1.0", "19": "1.0", "20": "1.0" } },
  "Enchanter": { "Damage Dice": "D4", "Recovery Dice": "D8", "Speed Modifier": "0", "Skills by Level": { "1": "3.0", "4": "1.0", "7": "1.0", "10": "1.0", "13": "1.0", "16": "1.0", "19": "1.0", "20": "1.0" } },
  "Assassin": { "Damage Dice": "D8", "Recovery Dice": "D10", "Speed Modifier": "+3", "Skills by Level": { "1": "3.0", "4": "1.0", "7": "1.0", "10": "1.0", "13": "1.0", "16": "1.0", "19": "1.0", "20": "1.0" } },
  "Archer": { "Damage Dice": "D6", "Recovery Dice": "D10", "Speed Modifier": "+2", "Skills by Level": { "1": "3.0", "4": "1.0", "7": "1.0", "10": "1.0", "13": "1.0", "16": "1.0", "19": "1.0", "20": "1.0" } },
  "Ninja": { "Damage Dice": "D6", "Recovery Dice": "D10", "Speed Modifier": "+4", "Skills by Level": { "1": "3.0", "4": "1.0", "7": "1.0", "10": "1.0", "13": "1.0", "16": "1.0", "19": "1.0", "20": "1.0" } },
  "Lancer": { "Damage Dice": "D6", "Recovery Dice": "D10", "Speed Modifier": "+2", "Skills by Level": { "1": "5.0", "4": "1.0", "7": "1.0", "10": "1.0", "13": "1.0", "16": "1.0", "19": "1.0", "20": "3.0" } },
  "Hunter": { "Damage Dice": "D6", "Recovery Dice": "D10", "Speed Modifier": "+2", "Skills by Level": { "1": "3.0", "4": "1.0", "7": "1.0", "10": "1.0", "13": "1.0", "16": "1.0", "19": "1.0", "20": "1.0" } },
  "Gunslinger": { "Damage Dice": "D6", "Recovery Dice": "D10", "Speed Modifier": "+2", "Skills by Level": { "1": "5.0", "3": "1.0", "5": "1.0", "7": "1.0", "9": "1.0", "11": "1.0", "13": "1.0", "15": "1.0", "17": "1.0", "19": "1.0", "20": "1.0" } },
  "Bard": { "Damage Dice": "D6", "Recovery Dice": "D8", "Speed Modifier": "+2", "Skills by Level": { "1": "5.0", "3": "1.0", "5": "1.0", "7": "1.0", "9": "1.0", "10": "1.0", "11": "1.0", "13": "1.0", "14": "1.0", "15": "1.0", "17": "1.0", "18": "1.0", "19": "1.0", "20": "1.0" } },
  "Alchemist": { "Damage Dice": "D4", "Recovery Dice": "D8", "Speed Modifier": "0", "Skills by Level": { "1": "5.0", "3": "1.0", "5": "1.0", "7": "1.0", "9": "1.0", "10": "3.0", "11": "1.0", "13": "1.0", "16": "1.0", "18": "2.0", "19": "1.0", "20": "3.0" } },
  "Elementalist": { "Damage Dice": "D6", "Recovery Dice": "D8", "Speed Modifier": "0", "Skills by Level": { "1": "3.0", "4": "1.0", "7": "1.0", "10": "1.0", "13": "1.0", "16": "1.0", "19": "1.0", "20": "1.0" } },
  "Reaper": { "Damage Dice": "D8", "Recovery Dice": "D10", "Speed Modifier": "0", "Skills by Level": { "1": "5.0", "3": "1.0", "5": "1.0", "7": "1.0", "9": "1.0", "10": "1.0", "11": "1.0", "13": "1.0", "14": "1.0", "15": "1.0", "17": "1.0", "18": "1.0", "19": "1.0", "20": "1.0" } },
  "Shaman": { "Damage Dice": "D6", "Recovery Dice": "D8", "Speed Modifier": "0", "Skills by Level": { "1": "3.0", "4": "1.0", "7": "1.0", "10": "1.0", "13": "1.0", "16": "1.0", "19": "1.0", "20": "1.0" } },
  "Slayer": { "Damage Dice": "D8", "Recovery Dice": "D10", "Speed Modifier": "0", "Skills by Level": { "1": "5.0", "3": "1.0", "5": "1.0", "7": "1.0", "9": "1.0", "11": "1.0", "13": "1.0", "15": "1.0", "17": "1.0", "19": "1.0", "20": "1.0" } },
  "Paladin": { "Damage Dice": "D8", "Recovery Dice": "D10", "Speed Modifier": "0", "Skills by Level": { "1": "5.0", "3": "1.0", "5": "1.0", "7": "1.0", "9": "1.0", "10": "1.0", "11": "1.0", "13": "1.0", "14": "1.0", "15": "1.0", "17": "1.0", "18": "1.0", "19": "1.0", "20": "1.0" } },
  "Artificer": { "Damage Dice": "D4", "Recovery Dice": "D8", "Speed Modifier": "0", "Skills by Level": {} }
};
// Class data loader and renderer
class ClassDataRenderer {
    constructor() {
        this.classesData = null;
        this.container = null;
    }

    async loadClassData() {
        try {
            // Try to fetch from JSON file first
            const response = await fetch('class_data.json');
            if (response.ok) {
                this.classesData = await response.json();
                return this.classesData;
            }
        } catch (error) {
            console.log('Could not load from JSON file, using embedded data');
        }

        // Fallback to embedded data - using the complete class data from your JSON
        this.classesData = {
            "classes": [
                {
                    "name": "Warrior",
                    "abilities": [
                        {"level": 1, "name": "Well Trained", "description": "You get 2 points in Weapon Proficiency and access to Light Melee and Heavy Melee weapon art on Weapon Art Tree LV3"},
                        {"level": 5, "name": "Quick Attack", "description": "If you perform a successful normal attack on a creature you may roll on Dexterity and on success you perform another normal attack roll. This ability can only be used once every 3 turns"},
                        {"level": 7, "name": "Heavy Attack", "description": "If you perform a successful normal attack on a creature you can perform a Strength roll and on success add your damage dice to the normal attack damage. This ability can only be used once every 3 turns"},
                        {"level": 10, "name": "Skilled Fighter", "description": "If you perform a successful normal attack on a creature you can cast a skill right after. This ability can only be used once every 3 turns"},
                        {"level": 12, "name": "Battle Spirit", "description": "You can roll an Emotion roll to go in \"Battle Spirit\" mode. You roll a D4+2 for the number of turns the mode will last ,and your damage dice for the extra damage you'll deal whenever you attack. Increase your Dexterity and  Vitality by 5 . You can't go into your battle Spirit mode only after a short rest."},
                        {"level": 15, "name": "War Cry", "description": "You can roll an Intitmidation roll to highly intimidate weaker enemies increasing their action rolls by 15 for D4+2 turns. When frightened creatures attack you, you get to roll for opportunity attack. You can't re-use this ability only after a short rest."},
                        {"level": 17, "name": "A Will of Metal", "description": "You can roll an Aura roll and you increase your skill damage by 50% for 4 turns. This ability can only be used again after a short rest"},
                        {"level": 20, "name": "Expert Fighter", "description": "Your damage dice is D10 now and you get an Extra Action every 3 turns."}
                    ]
                },
                {
                    "name": "Knight",
                    "abilities": [
                        {"level": 1, "name": "Favored Mount", "description": "You are now bonded with a creature you can ride. Enemies cannot target your steed they can only target you. No one can ride your steed except with your permission."},
                        {"level": 5, "name": "Rides Into The Battle", "description": "You get extra damage for charging into an enemy for ND4 where N is the number of SQ above 5 you moved in a straight line towads your enemy. Increase the number of dice by 1 for every upgrade level. This ability can only be used once every 3 turns"},
                        {"level": 7, "name": "Two In One", "description": "If you fail a normal attack action your steed can roll for a physical attack. This can only be used once every 3 turns"},
                        {"level": 10, "name": "Rally the Troops", "description": "You can roll on charisma to encourage yourself and your allies for 3 turns making them gain advantage on their combat rolls. This ability can only be used once every short rest"},
                        {"level": 12, "name": "Evasive Manoeuver", "description": "If an enemy fails an attack roll targeting you get to move in his turn and gaining extra D6 steps during your movement. "},
                        {"level": 15, "name": "Synced Souls", "description": "After a successful normal attack roll you can roll for your steed if it's also a success roll both your damage dice and the steed damage dice. This ability can only be used once every 3 turns"},
                        {"level": 17, "name": "Dedicate Your Hearts", "description": "You can roll on Charisma to encourage yourself and your allies for D4 turns making them deal critical normal attack damage during these turns. This ability can only be used once every long rest"},
                        {"level": 20, "name": "The Rider", "description": "Your damage dice is D10 now. And you get to roll for a second Extra Action for your steed."}
                    ]
                },
                {
                    "name": "Berserker",
                    "abilities": [
                        {"level": 1, "name": "Rage Counter", "description": "For every 10 taken damage you get 1 Rage counter. Rage counters can be used in other skills and abilities. Having at least 1 Rage counter means that you're in a Rage. Rage counters disappear after rest"},
                        {"level": 5, "name": "Fast & Furious", "description": "For every 2 rage counter you get +1SQ in your movement speed"},
                        {"level": 7, "name": "Mindless Rage", "description": "While in a rage you can't be psychologically affected unless from other skills and abilities and gain resistance to psychological effects of skills and abilities. "},
                        {"level": 10, "name": "Brutal ", "description": "If you get a critical damage in an attack action you get to roll an additional damage dice for extra damage. You critical success range for normal attacks if 8 now."},
                        {"level": 12, "name": "Destroyer", "description": "This ability can only used once per successful attack action you get to roll a damage dice extra damage for 1 Rage counters. The number of damage dice can be spent up to the number of damage dice you deal in a normal attack but also spend 1 rage counter for each dice rolled for the Destroyer"},
                        {"level": 15, "name": "Painless ", "description": "When you receive direct physical damage  you get to roll a D8 to reduce the receieved damage by that amount for 1 Rage counters\nIncrease the number of added dice for every 10 levels above level 15 starting from level 15 and you spend the same amount of Rage counters as the number of dice. "},
                        {"level": 17, "name": "Too Angry to Die", "description": "When the HP reaches 0 you get to continue for 3 extra turns before fainting, You can't perform any actions aside from Vitality based action"},
                        {"level": 20, "name": "Barbarian", "description": "You get 2 Rage counters instead of 1 . Your damage dice is a D10 now."}
                    ]
                },
                {
                    "name": "Gladiator",
                    "abilities": [
                        {"level": 1, "name": "Immense Strength ", "description": "You get 2 extra bonus stats in strength"},
                        {"level": 5, "name": "Heavy Hitter", "description": "You roll an extra damage dice for extra damage after a successful attack roll. This ability can only be used once ever 3 turns"},
                        {"level": 7, "name": "Body Slam ", "description": "You can body slam your enemy by performing a Vitality roll. You roll your damage dice for damage and D10 for the number of SQ you're going to push your enemy through. If you get above 8 SQ and your enemy is armed it disarms them. This ability can only used once every 5 turns.\nIncrease the number damage dice for every 10 levels above level 15 starting from level 15."},
                        {"level": 10, "name": "Much Stronger", "description": "You can add ND2 extra damage after a successful attack roll N being your level. This ability can only be used once every long rest"},
                        {"level": 12, "name": "Knock Out ", "description": "Dealing a critical damage stuns your enemy for the next turn. Attacking the stunned enemy lets you roll an extra damage dice "},
                        {"level": 15, "name": "Heavier Hits", "description": "For D6 turns your normal attack damage increases by  D6 for every turn. This ability can only be used once every long rest"},
                        {"level": 17, "name": "Unstoppable Force", "description": "Running through your enemies will deal them 2D10 damage on a failed Toughness roll"},
                        {"level": 20, "name": "The Brawler", "description": "Your damage dice is now D12. You can roll double the number of damage dice while performing a normal physical attack once every 3 turns. "}
                    ]
                },
                {
                    "name": "Samurai",
                    "abilities": [
                        {"level": 1, "name": "Battle Stance", "description": "You get 2 points in Weapon Proficiency and access to Katana, Nodachi and Naginata weapon art on Weapon Art Tree LV3"},
                        {"level": 5, "name": "Parry & Deflect", "description": "As a reaction when you are attacked by a melee normal attack you get to roll a D8 to reduce damage. \nIncrease the number of dice for every upgrade level. \nYou can also use this reaction to reduce an incoming normal ranged attack to 0."},
                        {"level": 7, "name": "Quick Draw", "description": "If you perform a normal attack while your weapon is sheathed, you get a disadvantage on the attack roll, you don't consume a bonus action to unsheath. and you also increase normal attack damage by 50%"},
                        {"level": 10, "name": "Second Strike", "description": "You get to roll a second damage dice after a successful attack for another attack. This ability can only be used once every 3 turns"},
                        {"level": 12, "name": "For Honor ", "description": "If you fail a melee attack roll you get to roll for a second one however if it fails you take half normal attack damage. This ability can only be used once every 3 turns"},
                        {"level": 15, "name": "Invisible Sword", "description": "If your enemy fails a direct melee attack targeting you get to roll for an attack to strike your enemy "},
                        {"level": 17, "name": "One With The Blade", "description": "You get D10 extra movement after rolling a successful melee attack roll. You can move in your enemy range without them getting to roll a reaction roll as well as disengage safely."},
                        {"level": 20, "name": "Master Of The Sword", "description": "Your damage dice is now D10. You get to a 30% chance getting a critical damage on a normal attack"}
                    ]
                },
                {
                    "name": "Martial Artist",
                    "abilities": [
                        {"level": 1, "name": "Discipline", "description": "You have a 4/6 chance for an extra action. The extra action can only be a Martial Artist action"},
                        {"level": 5, "name": "Extra Hit", "description": "You can re-roll for a second extra action this ability can only be used once every 3 turns"},
                        {"level": 7, "name": "Combo", "description": "You can re-roll for a second full action this ability can only be used once every 5 turns and it can be only a Martial Artist action"},
                        {"level": 10, "name": "Disarm", "description": "If your enemy fails to damage you while wielding a weapon you get to disarm them and damage them back. \nIf the enemy is unarmed you get to parry their attack. \nThis ability can only be used once every 5 turns"},
                        {"level": 12, "name": "Punch Barrage", "description": "If you get a critical success on a normal attack roll you get to roll ND4 damage N being half your current level. You can only use this ability once every short rest"},
                        {"level": 15, "name": "Chain Combo ", "description": "After a successful action roll you can roll a D4 for the number of  extra actions you can do this turn. The actions can only be Martial Artist based actions. This ability can only be used once every long rest."},
                        {"level": 17, "name": "Instinct Of The Fighter", "description": "You get a 60% to dodge an attack if possible . This ability can only be used once every 3 turns"},
                        {"level": 20, "name": "The Master", "description": "Your damage dice is D10 now. Having all and at least 3 battle actions a success during 1 turn grants you another action, this can only be triggered once every 5 turns."}
                    ]
                },
                {
                    "name": "Battle Mage",
                    "abilities": [
                        {"level": 1, "name": "Battle Aura", "description": "You can invoke your battle aura for 10 turns. They don't have to be consecutive turns as you choose when  to activate and deactivate your aura. However you are limited to 10 turns after every long rest"},
                        {"level": 5, "name": "Sane Body", "description": "When your battle aura is activated you get to roll 2DN (N = Strength bonus stats) for extra damage when performing a physical attack roll. Can only be used once in a round"},
                        {"level": 7, "name": "Strong Mind", "description": "When your battle aura is activated you get to roll 2DN (N = Aura bonus stats) for extra damage when performing a skill based attack, Can only be used once in a round"},
                        {"level": 10, "name": "Extra Attack", "description": "When your battle aura is activated you can roll  for a normal attack and  skill casting in a turn. This can only be used once every 3 turns"},
                        {"level": 12, "name": "Heavy Magic", "description": "If your battle aura is activated for more than 3 turns roll your damage dice after a successful skill casting roll. This can only be used once in a turn"},
                        {"level": 15, "name": "Perceptive Aura", "description": "Your aura expands you can now sense anything that enters a range of 15 SQ and you get 40% chance to dodge attacks that come from a range of 6 SQ"},
                        {"level": 17, "name": "Intimidating Presence", "description": "You aura is stronger when activated enemies with lower level get fear status. You get advanatge on Casting roll every 3 turns"},
                        {"level": 20, "name": "Arcane Fighter", "description": "Your damage dice now is D8 and your battle aura can last for 20 turns after every long rest"}
                    ]
                },
                {
                    "name": "Mage",
                    "abilities": [
                        {"level": 1, "name": "Magic Counter", "description": "You get 1 Magic counter for every successful skill cast. Magic counters can be used in other skills and abilities. Magic counters are lost after a short rest"},
                        {"level": 5, "name": "Replenishment", "description": "You can spend as much as you want Magic counter to recover D6 SP for each counter"},
                        {"level": 7, "name": "Extra Cast ", "description": "You can spend 5 Magic counters to cast an additional spell once in a turn."},
                        {"level": 10, "name": "Skilled Caster", "description": "For each 5 Magic counters you have add 1 additional casting bonus points."},
                        {"level": 12, "name": "Absolute Success", "description": "You can spend 3 Magic counter to reverse the outcome of a failed skill cast roll as long as it's not a critical failure. This can only be used once in 5 turns"},
                        {"level": 15, "name": "Magical Damage", "description": "You can increase the damage of a casted skill by an amount of magical counters you choose to spend X D4 . This ability can only be used once every 3 turns "},
                        {"level": 17, "name": "The Spellcaster", "description": "You automaitcally get an extra action to cast a skill if you have more than 10 Magic counters"},
                        {"level": 20, "name": "Arcane Caster", "description": "You get 2 Magic counters instead of 1 for every successful skill cast."}
                    ]
                },
                {
                    "name": "Sorcerer",
                    "abilities": [
                        {"level": 1, "name": "Magicraft", "description": "As a sorcerer you have the ability to use raw ressources to craft magic items.\nMagic Casting Tools are divided to categories. And each category enhances the spells cast by the tool of the same category. \nCategories : \n-Buff\n-Debuff\n-Psychological\n-Healing \n-Damage\n-Protection\n-Curse "},
                        {"level": 5, "name": "Flexible Casting", "description": "If you have more than one magic casting item you can cast up to 2 different spells of the coressponding type per casting roll. This ability can only be used once every 3 turns"},
                        {"level": 7, "name": "Endless Curse", "description": "Curse type spells you use will increase in duration by rolling an additional duration dice or doubling the set duration. If a magic item is used to cast the curse spell then this ability can be used only once every 3 turns else it will be used once every short rest"},
                        {"level": 10, "name": "Magic Detector", "description": "You have the ability to detect active magic items within a range of 10SQ  and determine the nature of activated magic if your logic roll was a success.\nIf you get a success on a sensing roll you get details of the activated magic depending on your roll result. If it's a critical success you get to know the weakness of the skill"},
                        {"level": 12, "name": "Mystical Prepatation", "description": "You can spend D4 hours preparing a spell and storing it in a suitable magic casting tool. But double the cost needed for the casting.  You can store up to 5 spells and increase the limit by 1 for each 2 levels of Sorcerer above 12. Prepared spells can be cast as an action without requiring a roll."},
                        {"level": 15, "name": "Mastery Of Magic", "description": "You can make spell scrolls from your spells by spending the required cost."},
                        {"level": 17, "name": "Metamagic", "description": "You can enhance one property of a casted spell of your chosing the GM choses the enhancement. This ability can only be used once every 3 turns."},
                        {"level": 20, "name": "Sorcerer Supreme", "description": "You can cast up to 3 spells when using Flexible Casting roll 2 dice or triple the value when using Endless curse and enhance 2 properties when using Metamagic"}
                    ]
                },
                {
                    "name": "Wizard",
                    "abilities": [
                        {"level": 1, "name": "Spellbook", "description": "As a Wizard you have a Grimoire in which you store Spells. Spells are a type of Skills that can only be used by casters. Each Wizard level you gain 5 Spell Tokens that will allow you to learn and add new spells to your Grimoire. Each Spell take a number of pages depending on its level. You can delete spells stored in your Grimoire. You start with 100 pages for your Grimoire"},
                        {"level": 5, "name": "Fast Caster", "description": "You can reduce your spell casting time by D4 turn for one spell. This ability can only be used once every 3 turns"},
                        {"level": 7, "name": "Arcana Force", "description": "If you succeed a spell casting roll you get cast a second spell simultaniously. This ability can only be used once every short rest"},
                        {"level": 10, "name": "Magic Store", "description": "Each rest that increases your SP above your maximum value store it in your grimoire you can add it to your bar whenever you want the limit is 30 SP. Increase the limit by 10 for every 10 levels of Wizard above level 10."},
                        {"level": 12, "name": "Magic Book", "description": "You can use spells written on other spellbooks if you own the book. Spellbooks are different than grimoires they contain speciliazed spells that can be used by any Wizard. Spells cast from Magic Books have their casting time increased by 2 turns.\nYou can transfer spells from other spellbooks to your grimoire. You need tokens to learn the spells."},
                        {"level": 15, "name": "Mastery Of Spells", "description": "You can instantly learn spells that require 2 tokens or less without the use of tokens"},
                        {"level": 17, "name": "Witchcraft", "description": "You can now cast up to 2 concentration spells at once."},
                        {"level": 20, "name": "The Spell Caster", "description": "You can have up to 200 pages in your grimoire. You gain 10 Spell Token each Wizard level"}
                    ]
                },
                {
                    "name": "Warlock",
                    "abilities": [
                        {"level": 1, "name": "Invocation", "description": "You can invoke your patron. An invocation last for turns and have multiple effects. You can only invoke your patron by doing a logic roll. You can only perform the invocation roll once per turn. You roll a 2D4 for the number of turns an invocation will last . You can only invoke your patron once every short rest. While invkoed depending on your Patron's type you receive an ability "},
                        {"level": 5, "name": "Give Me Strength", "description": "If your patron is invoked you get a D8 extra damage for every  damage type skill you cast. Increase the number of D8 dice for every 10 levels of Warlock."},
                        {"level": 7, "name": "Give Me Knowledge", "description": "If your patron is invoked you cast using only the half of the cost for the Warlock spells you have."},
                        {"level": 10, "name": "I Call Thee", "description": "If your HP is below the half you get 2 extra turns of invocation if your patron is already invoked, otherwise you must succeed an invocation roll.\nYou can now communicate with your Patron freely. "},
                        {"level": 12, "name": "A Painful Contract", "description": "You can re-invoke your patron for 2D4 turns for D12 SP each turn the patron is invoked."},
                        {"level": 15, "name": "Give Me Power", "description": "When your patron is invoked you can cast an additional Warlock spell for every 5 levels of Warlock you have in one turn. This ability can only be used once every long rest."},
                        {"level": 17, "name": "Take My life ", "description": "When your patron is invoked you can recover 2D10 SP and half the amount will be removed from your HP. Increase th number of dice for every 5 levels of  Warlock starting from this level."},
                        {"level": 20, "name": "Eldritch Master", "description": "You now roll 2D6 for the invocation turns with a 10 decrease for the logic roll"}
                    ]
                },
                {
                    "name": "Necromancer",
                    "abilities": [
                        {"level": 1, "name": "Walking Dead", "description": "You can control up to 3 Tier 1 Undead at once"},
                        {"level": 5, "name": "Soul Harvest", "description": "Every time a creature die within a range of 10 SQ you gain 3D6 MP and SP. This can only be used once every 5 turns. Increase the number of D6 dice by 1 every upgrade level"},
                        {"level": 7, "name": "Corpse Animator", "description": "You can control up to 3 Tier 2 Undead and 5 Tier 1 Undead at once. You can summon up to 3 Tier 1 undead at once but increase the cost amount by 50%"},
                        {"level": 10, "name": "Zombiefied", "description": "If your HP reaches 0 you get to continue as long as you have SP and MP however every damage you receieve will be removed from your MP instead"},
                        {"level": 12, "name": "Master of The Undead", "description": "You can control up to 3 Tier 3 Undead , 5 Tier 2 Undead and 7 Tier 1 Undead at once. You can summon up to 5 Tier 1 undead or up to 3 Tier 2 undead at once but increase the cost by 50%. You can now hide the summoned undead in another dimension and re-summon them again as an action. The undead disappear after 24 hours inside the dimension"},
                        {"level": 15, "name": "Sacrifice", "description": "You can sacrifice an undead you summoned to add half of its current HP to yours or to an ally. This ability can only be used once every 5 turns."},
                        {"level": 17, "name": "The Occult", "description": "Tier 3 Undead you control now can act on their own following an order without the need to control them. Human Undead you control can have conciousness and personality."},
                        {"level": 20, "name": "Death Caster", "description": "You can control up to 5 Tier 3 Undead , 7 Tier 2 Undead and 10 Tier 1 Undead at once. You can summon up to 7 Tier 1 undead or up to 5 Tier 2 undead at once but increase the cost by 50%.\nWhen an undead of yours dies you can restore to yourself or an ally ND8 HP N being the tier of the undead."}
                    ]
                },
                {
                    "name": "Guardian",
                    "abilities": [
                        {"level": 1, "name": "Trap Sensor", "description": "A normal perception or sensing roll can tell you about the locations of traps and ambushes"},
                        {"level": 5, "name": "Reselient Body", "description": "You can gain resistance on physical damage and advantage on Vitality rolls on a successful Toughness roll for D4+2 turns. You can only use this once after a short rest"},
                        {"level": 7, "name": "Summoned Barrier", "description": "When you are attacked physically you can conjure barrier that nullfies the damage to 0. This ability can only be used once every 5 turns"},
                        {"level": 10, "name": "Life Energy", "description": "Once every short rest you can convert an amount of your HP to either MP or SP"},
                        {"level": 12, "name": "Guard", "description": "You can sense the presence of anyone who is 50 SQ near you. This ability lets you know about the number , aura and even intent of those you sense."},
                        {"level": 15, "name": "A Rest For The Heroes", "description": "During a short rest you can increase your allies's number of recovery dice by D8+2 and increase your HP recovery by 25%"},
                        {"level": 17, "name": "Shield", "description": "When you receive damage you can create a  3SQ shield that reduces the damage by rolling roll the same damage dice rolled for it. This ability can oly be used once every 3 turns"},
                        {"level": 20, "name": "The Defender", "description": "Your damage dice is D8 now. You gain resistance against curses and long term damage. You gain 5 Toughness points"}
                    ]
                },
                {
                    "name": "Summoner",
                    "abilities": [
                        {"level": 1, "name": "Summon & Capture", "description": "You can summon a up to 3 Tier 1 monsters or above and control them at once. Monsters you defeat and you don't kill can be captured and used as summons by rolling a D100 for 60% chance of capture"},
                        {"level": 5, "name": "Faithful", "description": "Monsters you summoned and in a range of 3 SQ of you will automatically defend you in case of a physical attack "},
                        {"level": 7, "name": "Superhuman Summons", "description": "You can summon up to  3 Tier 2  monsters or above and up to 5 Tier 1 monsters. Monsters you summon can execute an order without you having to command them "},
                        {"level": 10, "name": "Loyal", "description": "You can summon a monster with half its cost by tributing another monster of a lower Tier. The more differences between the tiers the more the number of monster required for the tribute increases"},
                        {"level": 12, "name": "Monster Army", "description": "You can summon Tier 3 monsters ,up to 5 Tier 2 monsters or above and up to 7 Tier 1 monsters. You can summon up to 3 Tier 1 monsters at once"},
                        {"level": 15, "name": "Monster Spell", "description": "You can summon Tier 4 monsters. You can use the skills of your summons without summoning them now increasing their cost by 25%."},
                        {"level": 17, "name": "Nuclear Summon", "description": "You can summon Tier 5 monsters. Monsters now get an extra action roll."},
                        {"level": 20, "name": "The Caller", "description": "You can summon up to 3 Tier 3 to Tier 5 monsters. You can now perform ritual summons for Tier 6 or higher monsters."}
                    ]
                },
                {
                    "name": "Cleric",
                    "abilities": [
                        {"level": 1, "name": "Will of God", "description": "As a cleric you choose a god to follow that will allow you to use his special ability and skills. You can receive Divine Blessings by praying before a long rest. The amount of Divine Blessings is equal to half your Cleric level + D4 + Compassion substat points"},
                        {"level": 5, "name": "God's Mercy", "description": "You can now use the special ability bestowed by the god "},
                        {"level": 7, "name": "Domain of Life ", "description": "You can consume 1 Divine Blessing to double the value of the next healing spell you use. This ability can only be used once every 3 turns"},
                        {"level": 10, "name": "Domain of Strength ", "description": "You can consume 1 Divine Blessing to add 50% to the value of dice rolled for the next enhancement spells you will use. This ability can only be used once every 3 turns."},
                        {"level": 12, "name": "Domain of Knowledge", "description": "You can consume 1 Divine Blessing when you roll a perception or knowledge roll  you can roll a D100 on 70% chance of additional useful information "},
                        {"level": 15, "name": "Domain of Protection", "description": "You can consume 1 Divine Blessing and choose 1 damage type to receive a resistance to for 3 turns. You can't use this ability for the next 3 turns after it was activated and you can't choose the same damage type consecutively."},
                        {"level": 17, "name": "Domain of War ", "description": "You can consume 1 Divine Blessing to double the values of the next damage cleric spell you use. This ability can only be used once every  3 turns"},
                        {"level": 20, "name": "God's Servant ", "description": "You now receive additional D4+2 Divine Blessings. You gain D8 HP recovery dice equal to half your cleric level and your allies restore D6 recovery dice during a short rest."}
                    ]
                },
                {
                    "name": "Enchanter",
                    "abilities": [
                        {"level": 1, "name": "A Work of Enchantement", "description": "You can enchant weapons and objects by spending the cost, ressources and time needed for the enchantement. Enchantements can strengthen features or add additionnal effects to an object"},
                        {"level": 5, "name": "Magic Hacker", "description": "You can study and decode magic enchantement and seals you can come in contact with. Giving you the ability to manipulate and change it in case of a total understanding"},
                        {"level": 7, "name": "School Of Creation", "description": "You can use one of the abilities once in a turn: \nTransmutation: Halve the cost of Transmutation type skills casted in this turn. This ability can only be used once every 3 turns\nAbjuration: Abjuration type spells you cast will increase in duration by D4. This ability can only be used once every 3 turns\nConjuration: Objects you conjure will have in increase of 50% of their base HP. This ability can only be used once every 5 turns"},
                        {"level": 10, "name": "School Of Power", "description": "You can use one of the abilities once in a turn: \nEnchantement: You can double the targets of Enchantment. This ability can only be used once every long rest\nEvocation: Increase the value of damage or heal type skills you use by adding D4 extra dice . This ability can only be used once every 5 turns\nWar: You can increase the damage enhancement and reduction spells values by 50%. This ability can only be used once every 3 turns"},
                        {"level": 12, "name": "School Of Mind", "description": "You can use one of the abilities once in a turn: \nDivination: When you successfully cast a Diviniation type spell you can make it have a critical sucess. This ability can only be used once every long rest\nIllusion: Creatures affected by your illusions will have a 10 increase in Wisdom rolls. This ability can only be used once every 5 turns\nPsychological: You gain advantage when casting a Psychological spell on weaker creature."},
                        {"level": 15, "name": "Shared Wisdom", "description": "If a creature and/or an object they're holding receives at least 3 enhancements or buffs from your spells, The creature receive a -10 in Casting rolls"},
                        {"level": 17, "name": "One With The Weave", "description": "You restore D4 SP for every active spell you casted within an area of 4 SQ"},
                        {"level": 20, "name": "Manipulator Of Magic", "description": "Once every 3 turns restore 3D6 SP and creatures within a range of 3 SQ of you restore D6 MP. Increase the number of dice by 1 for every upgrade level after level 20"}
                    ]
                },
                {
                    "name": "Assassin",
                    "abilities": [
                        {"level": 1, "name": "Murder Weapon", "description": "You get 2 points in Weapon Proficiency and access to Dagger and Short Sword weapon art on Weapon Art Tree LV3"},
                        {"level": 5, "name": "Sneak Attack", "description": "You inflict maximum damage when you attack an enemy that didn't notice you"},
                        {"level": 7, "name": "Vital Strike", "description": "You can reroll the number of dices who got max value in an normal attack rolls for extra damage.  Critical strikes are considered max values on all dice rolls"},
                        {"level": 10, "name": "Stealthy ", "description": "You can get -10 in your stealth roll for the next roll but your speed drops by the half. This ability can only be used once every 3 turns"},
                        {"level": 12, "name": "Study the Weakness", "description": "You can study your enemy for 3 turns  by rolling 3 successful knowledge rolls.  If you do get the 3 successful knowledge rolls you get to attack the enemy you've been studying with tripled maximum damage "},
                        {"level": 15, "name": "First to Damage ", "description": "You get to go the first at the start of every round if you're in stealth mode "},
                        {"level": 17, "name": "Bleeding Edge", "description": "When rolling for a normal physical attack you get to roll a D4+1 turns of D10 bleeding damage. Increrase number of rounds each upgrade level This ability can only be used once every 5 minutes"},
                        {"level": 20, "name": "The Hitman", "description": "Your damage dice is now D10 and your critical success on normal attacks is increased to 10."}
                    ]
                },
                {
                    "name": "Archer",
                    "abilities": [
                        {"level": 1, "name": "Archery ", "description": "You get 2 points in Weapon Proficiency and access to Bow and Longbow weapon art on Weapon Art Tree LV3"},
                        {"level": 5, "name": "Hidden Shot ", "description": "If you're stealthy or your enemy doesn't notice you get to deal extra D8 damage on any archery based attack. \nAdd additional D8 dice for every upgrade level"},
                        {"level": 7, "name": "Triple Shot", "description": "You can shoot up to 3 arrows in normal attack roll. Roll a D3 for how many arrows hit the target. You can change the stance of shooting and fire the arrows horizontally in a cone hitting at least 2 creatures choosing which arrows hit which creature. To use this ability you need to use your Bonus Action to ready your arrows. This ability can only be used only once every 3 turns."},
                        {"level": 10, "name": "Trick  Shot", "description": "You can now shoot far away targets up to 20 SQ range or through thin obstacles and in unusual manners such as possible curves. "},
                        {"level": 12, "name": "Quintiple Shot", "description": "You can shoot up to 5 arrows in one action. Roll a D5 for how many arrows hit the target. You can shoot the arrows on an area of 3SQ  hitting  no less than 3 creatures and no more than 5 creatures, choosing which arrow to hit which creature. To use this ability you need to use your Bonus Action to ready your arrows. This ability can only be used only once every 5 turns."},
                        {"level": 15, "name": "Extra Shots", "description": "If you get a critical success on a normal attack roll you get to roll D6 for extra shots"},
                        {"level": 17, "name": "Danger Zone", "description": "You can attack all the enemies within a range of 6SQ. This ability can only be used once every short rest"},
                        {"level": 20, "name": "The Ranger", "description": "Your damage dice is D8 now.  You can perform 3 conescutive shots each with different roll increasing your roll by 5 for each shot.  This can only be used once in a minute."}
                    ]
                },
                {
                    "name": "Ninja",
                    "abilities": [
                        {"level": 1, "name": "Shadow Walker", "description": "You get extra 2 points in stealth stats, You can throw up to 2 throwing weapons per action."},
                        {"level": 5, "name": "Substitution Jutsu", "description": "At the end of your turn you can use this ability. It lasts for 3 turns , can only be used once and can only be used again only after 5 turns of its last use. If you do use it and enemy attacks you , you substitue yourself with a tree trunk and teleport behind the enemy who attacked you ."},
                        {"level": 7, "name": "Hidden Jutsu", "description": "If you're stealthy and your enemy doesn't notice your presence you can attack up to 3 times in one turn. Can only be used once every 5 turns."},
                        {"level": 10, "name": "No Presence ", "description": "You can erase your presence and cannot be noticed unless seen. You'll be stealthy for 5 turns. This ability can only be used once every short rest. You can throw up to 5 throwing weapons  per action"},
                        {"level": 12, "name": "Shadow Runner", "description": "Every turn you get D10 extra steps. After using this ability you gain advantage on stealth rolls when running and no disadvantage on hard terrains"},
                        {"level": 15, "name": "Trained ", "description": "You gain resistance over poison damage and illusions and advantage on Deception rolls"},
                        {"level": 17, "name": "Ninjutsu", "description": "You get -10 advantage in casting every 3 turns."},
                        {"level": 20, "name": "The Shinobi", "description": "Your damage dice is now D8 you get to throw up to 7 throwing weapons per action."}
                    ]
                },
                {
                    "name": "Lancer",
                    "abilities": [
                        {"level": 1, "name": "Fencer", "description": "You get 2 points in Weapon Proficiency and access to Light and Heavy Polearm type weapon art on Weapon Art Tree LV3"},
                        {"level": 5, "name": "Pierce The Armor", "description": "Defensive abilities and skills have no effect on your damage "},
                        {"level": 7, "name": "Vital Target", "description": "Roll a D100 for 20% chance after every successful normal attack roll for critical damage"},
                        {"level": 10, "name": "Defensive Stance", "description": "You can go on a defensive stance. When you're in a defensive stance your speed is reduced to half and you're unable to take the dash action. You can make opporutnity attacks on creatures who enter your attack range. If you go out of the defensive stance you enter a cooldown of rounds equal to how many turns you spent in the stance."},
                        {"level": 12, "name": "Spear Parry ", "description": "You get 20% chance on every melee attack you recieve to deflect it "},
                        {"level": 15, "name": "Lance Rain", "description": "After a sucessful normal attack you get to stab your enemy with your spear multiple times dealing ND4 damage (N being half your Lancer level) This ability can only be used once every long rest"},
                        {"level": 17, "name": "Dash & Stab", "description": "For each SQ above the 4 you run in a straight line while performing a normal attack roll increase damage by D6. This ability can only be used twice every short rest"},
                        {"level": 20, "name": "The Spearman", "description": "Your damage dice is  D8 now. Increase your normal striking range to 3 SQ."}
                    ]
                },
                {
                    "name": "Hunter",
                    "abilities": [
                        {"level": 1, "name": "Beast Tamer", "description": "You tame a familiar. Familiars can't be any monster they have to be tameable monsters. You can tame up to N number of familliars (N being your Hunter Level/10). Familiars can grow and evolve and they also have traits. Familiar are loyal to the tamer and will fight for him. Familiars can't act on their own unless commanded or in a defensive manner."},
                        {"level": 5, "name": "Mind Link", "description": "You can communicate with your familiar telepathically. You can also see through its eyes and roll on his perception as yours."},
                        {"level": 7, "name": "Protection of The Beast", "description": "You can either make your familliar take damage for you or you take damage for your familiar for a turn. This ability can only be used once every 2 turns"},
                        {"level": 10, "name": "Double Attack", "description": "If you and your familiar succeed each a normal attack you get to perform another normal attack adding to your damage your familiar's damage dice. This ability can only be used once every 3 turns"},
                        {"level": 12, "name": "Magical Beast", "description": "Your familiar can now have his own MP and SP bars he can use instead of yours. Each familiar now get their own action"},
                        {"level": 15, "name": "Faster & Stronger", "description": "Increase your familiar's number of damage dice by 1 and his speed by half of the base value.\nIncrease the number of damage dice by 1 for each 10 levels starting from level 17. "},
                        {"level": 17, "name": "Release Form", "description": "Your familiars now can gain access to their Release Form for 5 turns. A Release Form gives a familiar a power boost and additional traits. You can only awaken a Release Form once every 10 turns"},
                        {"level": 20, "name": "The Beast Master", "description": "You can now share the Physical stats and damage dice of your familiar for 5 turns and you also receive your familliar's traits . You and your familiar now get each a battle action and extra action for each. This ability can only be used once every long rest"}
                    ]
                },
                {
                    "name": "Gunslinger",
                    "abilities": [
                        {"level": 1, "name": "Marksmanship", "description": "You get 2 points in Weapon Proficiency and access to Pistol type weapon art on Weapon Art Tree LV3"},
                        {"level": 5, "name": "Explosive Shot", "description": "You get to roll ND2 extra damage (N being your current level) after a successful normal gunshot action. This ability can only be used once long rest."},
                        {"level": 7, "name": "Aim", "description": "You can enter the Aim mode. While in Aim mode your speed is reduced by half and you consume your bonus action to maintain it. You gain advantage on your normal attacks with the gun. you can disarm your opponent causing no damage instead by performing a normal attack. The shot will cause the weapon to be launched far from its wielder"},
                        {"level": 10, "name": "Fast Trigger", "description": "As a reaction If your enemy is about to physically attack you  can counter their attack by shooting them back. Or You can use your gun to deflect a ranged normal attack and then shooting the enemy who attacked you. This ability can only be used once every 4 turns"},
                        {"level": 12, "name": "Drill Shot", "description": "Your shot now can go through a target, causing same damage to objects or creatures directly behind the target in a range of 3 SQ."},
                        {"level": 15, "name": "Marksman Mark", "description": "You Mark a creature you can see and after 3 turns you can hit its vital points dealing critical damage on normal attack rolls within half your Weapon Proficiency range."},
                        {"level": 17, "name": "Killshot", "description": "You can only use this on creatures on your level or less and it's the only action you can take in a turn; You shoot 1 bullet towards a creature and roll a D10 and depending on the value an event takes place:\n1-2: The gun is damaged and needs to be repaired to be able to be used again\n3-9: The creature's HP is reduced to half \n10: The creature's HP is reduced to 0 and you can't use this ability only after a week\nYou can only use this ability once every long rest"},
                        {"level": 20, "name": "The Shooter", "description": "Your damage dice is now D8. Once every 5 turns you can reload without taking a bonus action."}
                    ]
                },
                {
                    "name": "Bard",
                    "abilities": [
                        {"level": 1, "name": "Jack of All Trades", "description": "You get to add 3 to one of each of the Bonus Stats under Dexterity, Logic and Charisma."},
                        {"level": 5, "name": "Bardic Inspiration", "description": "For every point you have in Charisma Bonus Stats you get 1 Bardic Inspiration Dice (D10). You can choose one creature a turn and expend a dice. The creature chooses when to use the Bardic Inspiration. If it does reduce its rolls by the value it rolled. for the next action. You regain the dice after a long rest."},
                        {"level": 7, "name": "Silver Tongue", "description": "You get advanatge on social rolls for the next minute. This ability can only be used once every short rest"},
                        {"level": 10, "name": "Sword Dance", "description": "When attacking using a melee weapon you can roll on Dexterity. On success you get to a roll a D6 for the number of turns you can perform up to two attack action rolls using the weapon. This ability can only be used once every long rest."},
                        {"level": 12, "name": "Motivational Support", "description": "You gain advatange on the next Casting roll of a support skill you're going to use. This ability can only be used once every 3 turns"},
                        {"level": 15, "name": "Room Reader", "description": "You gain more information on Insight checks as well as you can add an Insight roll on your perception roll for more information in a social setting."},
                        {"level": 17, "name": "Magical Artist", "description": "After a successful Casting roll, you can perform 3 Charisma rolls. If all of them are a success your spellcasting roll become a critical success. This ability can only be used once every 5 turns."},
                        {"level": 20, "name": "The Entertainer", "description": "Your damage dice is D8 now. Your bardic inspiration dice is D12. You gain advanatrge on social rolls on creatures you your perfroemd a successful Performance roll for."}
                    ]
                },
                {
                    "name": "Alchemist",
                    "abilities": [
                        {"level": 1, "name": "Transmutation", "description": "As an Alchemist you are able to transmute objects following the law of equivalant exchange. This ability lets you fix broken objects , transmute small objects and transmute potions."},
                        {"level": 5, "name": "Duplicator", "description": "When transmuting a potion you can transmute a second one with the cost of a single one . This ability can only be used once after a short rest"},
                        {"level": 7, "name": "Master of Puppets", "description": "You can now control up to 4 Golems or Hommunculus"},
                        {"level": 10, "name": "Enhanced Transmutation", "description": "You can enhance and improve Golem or Hommunculus when creating them by expending the proper materials and cost for that\n"},
                        {"level": 12, "name": "Book of Formulas", "description": "You can now combine some potions creating potions with multiple effects. You can also create new formulas adding modifications to other potions you know how to make"},
                        {"level": 15, "name": "All Tested", "description": "You gain resistance to Physical Status Effects."},
                        {"level": 17, "name": "Combined Creation", "description": "You can now combine Golems and Hommunclus while creating them to create an even stronger creation."},
                        {"level": 20, "name": "Expert Transmuter", "description": "You can control up to 6 Golems and Hommunculus and decompose potions you transmuted to base materials"}
                    ]
                },
                {
                    "name": "Elementalist",
                    "abilities": [
                        {"level": 1, "name": "First Element", "description": "You get to choose one of the 7 main elements as your first element to use : Fire , Water, Wind , Earth, Electricity, Dark , Sky"},
                        {"level": 5, "name": "Elemental Strike", "description": "You can now physically attack your enemy with an elemental attack depending on the element. \nFire : Roll D8 for extra burn damage per upgrade level\nWater : The damage you dealt is added to your HP\nWind : You can attack a second time once in a turn\nEarth : You knock back your enemy disarming them on a failed Toughness roll\nElecrticity : Your enemy is stunned for the next turn on a failed toughness roll (once per ability activation)\nDark : Your enemy can't cast the next turn \nSky : You get an extra action (once per ability activation)\nThis ability last for 3 turns can only be used once every 3 turns after the duration."},
                        {"level": 7, "name": "Elemental Coating", "description": "You can coat your body in your element for 2 turns getting an effect depending on the element \nFire : If you're physically attacked your enemy gets D8 burn damage per upgrade level\nWater : The normal attack damage you recieve is added to your HP instead of being dealt\nWind : You dodge a physical attack, once in a round\nEarth : You have a resistance to physical damage\nElecrticity : Your enemy is stunned for the next turn if he physically attacks you on a failed toughness roll (once per ability activation)\nDark :  You nullify a magical or energy attack targeting you\nSky : You can roll for an extra action during the turn of the enemy who's attacking you (once per ability activation)\nYou gain resistance to the damage of the element of your Coating\nThis ability can only be used once every 5 turns"},
                        {"level": 10, "name": "Second Element", "description": "You get to choose your second element from the main elemenets."},
                        {"level": 12, "name": "Double Effect", "description": "When Elemental Strike or Elemental Coating  is activated you can also add the effect of your second element"},
                        {"level": 15, "name": "Ranged Attack", "description": "You get the ability to roll for a ranged attack on logic without a cost dealing 2D6 damage . \nIncrease the number of damage dice every upgrade level."},
                        {"level": 17, "name": "Elemental Construct", "description": "You can create a weapon from your elements for D6+2 turns depending on the element. Roll the dice corresponding to the weapon to deal the damage when striking with the weapon. \nFire : Swords (2D8)\nWater : Tridents (2D6)\nWind : Bow and Crossbows (4D4)\nEarth : Hammers and Maces (2D12)\nElecrticity : Guns (6D4)\nDark : Scythes and Axes (4D6)\nSky : Spears  (2D10)\nAdd a unit of dice every upgrade level\nThis ability can only be used once every 3 turns after the duration"},
                        {
                            "level": 20,
                            "name": "Mixed Element",
                            "description": "You can now mix your two elements:<br>\
                          Fire + Water = Mist<br>\
                          Fire + Wind = Explosion<br>\
                          Fire + Earth = Lava<br>\
                          Fire + Electricity = Laser<br>\
                          Fire + Dark = Black Flame<br>\
                          Fire + Sky = Sky Flame<br>\
                          Water + Wind = Ice<br>\
                          Water + Earth = Wood<br>\
                          Water + Electricity = Plasma<br>\
                          Water + Dark = Acid<br>\
                          Water + Sky = Holy Water<br>\
                          Wind + Earth = Sand<br>\
                          Wind + Electricity = Storm<br>\
                          Wind + Dark = Gas<br>\
                          Wind + Sky = Pressure<br>\
                          Earth + Electricity = Metal<br>\
                          Earth + Dark = Shadow<br>\
                          Earth + Sky = Gravity<br>\
                          Electricity + Dark = Black Lightning<br>\
                          Electricity + Sky = Lightning<br>\
                          Dark + Sky = Chaos"
                          }
                          
                    ]
                },
                {
                    "name": "Reaper",
                    "abilities": [
                        {"level": 1, "name": "Death Harvest", "description": "You get 2 points in Weapon Proficiency and access to Scythe weapon art on Weapon Art Tree LV3"},
                        {"level": 5, "name": "Soul Reaper", "description": "Every normal attack damage you deal reduce the half of it from both MP and SP of the enemy and you deal double damage to magical constructs"},
                        {"level": 7, "name": "Death's Raiment", "description": "Creature who were dealt necrotic damage from you have 40% to not be able to heal or cast skill for the next 3 turns. This can only be used once per creature."},
                        {"level": 10, "name": "Necrotic Healing", "description": "An enemy you defeat you receive 3 Recovery Dice you can roll. This can only be used once every 5 turns.\nIncrease the number of Recovery Dice by 1 every upgrade level"},
                        {"level": 12, "name": "Judgement", "description": "Deal double damage to spirits and undead. Your normal attacks bypass physical resistances."},
                        {"level": 15, "name": "Death's Door ", "description": "Weaker creatures in your presence who faill a Willpower roll each start of the round receive D8 Psychic damage and gain disadvantage on attack rolls targeting you. If you succeed an Aura roll creatures of your level or stronger can be affected on a failed Willpower roll with advantage and receive half damage"},
                        {"level": 17, "name": "No Reserructions This Time", "description": "If you defeat an enemy you can decide wether you instantly kill him or not. If you do you get to add 2 extra damage dice dice to your base damage dice for 5 turns. This can only be used once in a minute"},
                        {"level": 20, "name": "Angel Of Death", "description": "Your damage dice is now D10.  You have 40% chance of negating a single magical or energy attack directed at you by swinging your weapon at it."}
                    ]
                },
                {
                    "name": "Shaman",
                    "abilities": [
                        {"level": 1, "name": "Sixth Sense ", "description": "You can communicate with spirits and can sense them in a range of 20 SQ"},
                        {"level": 5, "name": "See The Soul", "description": "When you perform a perception action you can see how much the creature you're checking has MP and SP. You gain advantage on Insight and Sensing rolls for this creature"},
                        {"level": 7, "name": "Spirit Of The Beast", "description": "You can summon a Monster Type Spirit to act as your guardian spirit . Each Spirit as its own stats and abilities. Guardian Spirits can only attack your enemy when they fail an attack roll targeting you. Guardian Spirits last for 2D4 turns and can only be summoned once every short rest. \nYou can make your Guardian Spirit posess you. Posession turns counts as Summoning turns if the summoning runs out so will the posession. When posessed your guardian spirit act as a posession spirit only \nOne Guardian spirit of each type can be summoned at once"},
                        {"level": 10, "name": "Spirit Of The Adventurer", "description": "You can summon an Adventurer Type Spirit to act as your guardian spirit.\nYou can infuse your guardian spirit to your weapon. Infusion turns counts as Summoning turns if the summoning runs out so will the infusion, When infused your guardian spirit act as an infusion spirit only"},
                        {"level": 12, "name": "Channeling", "description": "Each spirit you summon by skill or ability will  have its dice rolls values increased by 50% for 3 turns. This ability can only be used once every short rest"},
                        {"level": 15, "name": "Spiritual Bonds", "description": "Each 5 levels of Shaman you can make a bond with another Guardian Spirit of a type of your choice"},
                        {"level": 17, "name": "Spirit Festival", "description": "Increase the Guardian Spirit presence round by half the Aura substat points"},
                        {"level": 20, "name": "The Medium", "description": "You can summon Guardian spirits of the same time as long as one is in Posession or Infusion. You can also change between Guardian Spirits Posession and Infusion"}
                    ]
                },
                {
                    "name": "Slayer",
                    "abilities": [
                        {"level": 1, "name": "Demi-Human", "description": "You get to choose the creature you want to infuse in your body and use its power. You can transform to the Half-Form of the creature. That's called Transformation. Transformation lasts 1 round per Slayer level and can only be used again after a long rest. You can return to your  normal form or go back to your Transformation at the start of each turn."},
                        {"level": 5, "name": "Super Power", "description": "When you're transformed reduce your normal attack rolls by 5 and increase damage by D8"},
                        {"level": 7, "name": "First Ability", "description": "When you're in Transformation you can use the first ability of the creature you transform to "},
                        {"level": 10, "name": "Reactive Transformer", "description": "As a reaction You can transform at any point of the turn  and it counts as transforming for a round. This ability can only be used once every  3 turns"},
                        {"level": 12, "name": "Second Ability", "description": "When you're in Transformation you can use the second ability of the creature you transform to "},
                        {"level": 15, "name": "Release The Monster", "description": "If your HP is below 30% you can transform and stay in Transformation. Turns don't count as long as your HP is below 30%"},
                        {"level": 17, "name": "Third Ability ", "description": "When you're in Transformation you can use the third ability of the creature you transform to "},
                        {"level": 20, "name": "Full Transformation", "description": "Your damage dice is D10 now and you can transform to the complete form and use the ultimate ability of the creature. Full transformation consumes double the duration of the half transformation."}
                    ]
                },
                {
                    "name": "Paladin",
                    "abilities": [
                        {"level": 1, "name": "Divine Oath", "description": "You get to choose which god you want to follow. Depending on which god you get his special ability and related skills.\nYou can receive Divine Graces by praying before a long rest. The amount of Divine Graces is equal to half your Paladin level + D4 + Emotion substat points"},
                        {"level": 5, "name": "God's Grace", "description": "You can use the god's special ability "},
                        {"level": 7, "name": "Oath Of Devotion", "description": "By rolling on empathy you get a protective aura reducing damage by D8 until your next turn . \nYou only use this ability once every 3 turns and it consumes 1 Divine Grace\nIncrease the number of D8 dice per upgrade level"},
                        {"level": 10, "name": "Oath Of Conquest", "description": "By rolling on charisma you increase your enemies attack rolls targeting you by 10 and reduce yours and your allies by 10 until your next turn.\nYou only use this ability once every 3 turns and it consumes 1 Divine Grace"},
                        {"level": 12, "name": "Oath Of Redemption", "description": "By rolling on empathy the damage you deal with normal attacks until the end of your next turn, half of it will be added to your HP and the other half to an ally of your chosing's HP. If there's no allies you only get the half of the damage added to your HP . This ability can only be used once every 3 turns and it consumes 1 Divine Grace."},
                        {"level": 15, "name": "Oath Of Vengeance ", "description": "By rolling on charisma you can deal damage to an enemy equal to the half of the damage you will take from normal attacks until the end of your next turn. This ability can only be used once every 3 turns and it consumes 1 Divine Grace"},
                        {"level": 17, "name": "Offering To The God", "description": "By offering Half of your  maximum HP SP MP you get critical success rolls for the next 2 turns . This ability can only be used once every long rest."},
                        {"level": 20, "name": "The Believer ", "description": "Your damage dice is now D10. You again additional D4+2 Divine Graces"}
                    ]
                }
            ]
        };
        
        return this.classesData;
    }

    getClassIcon(className) {
        const iconMap = {
            'Warrior': '⚔️',
            'Knight': '🛡️',
            'Berserker': '😤',
            'Gladiator': '🥊',
            'Samurai': '🗡️',
            'Martial Artist': '🥋',
            'Battle Mage': '⚡',
            'Mage': '🔮',
            'Sorcerer': '✨',
            'Wizard': '📚',
            'Warlock': '👹',
            'Necromancer': '💀',
            'Guardian': '🛡️',
            'Summoner': '👻',
            'Cleric': '⛪',
            'Enchanter': '🔮',
            'Assassin': '🗡️',
            'Archer': '🏹',
            'Ninja': '🥷',
            'Lancer': '🔱',
            'Hunter': '🐺',
            'Gunslinger': '🔫',
            'Bard': '🎵',
            'Alchemist': '🧪',
            'Elementalist': '🌪️',
            'Reaper': '☠️',
            'Shaman': '🔮',
            'Slayer': '👹',
            'Paladin': '⚜️',
            'Artificer': '⚙️'
        };
        return iconMap[className] || '⚔️';
    }

    renderClasses(containerId = 'classes-container') {
        this.container = document.getElementById(containerId);
        if (!this.container) {
            console.error('Container not found:', containerId);
            return;
        }

        if (!this.classesData || !this.classesData.classes) {
            this.container.innerHTML = '<p class="error-message">No class data available.</p>';
            return;
        }

        // Track expanded class
        let expandedClass = null;

        const classesHTML = this.classesData.classes.map(classInfo =>
            this.createClassCard(classInfo)
        ).join('');

        this.container.innerHTML = `
            <div class="classes-grid">
                ${classesHTML}
            </div>
        `;

        // Add animation on load
        this.animateCards();

        // Accordion logic for details
        const allCards = this.container.querySelectorAll('.class-card');
        allCards.forEach(card => {
            const btn = card.querySelector('.show-details-btn');
            const details = card.querySelector('.class-details');
            if (btn && details) {
                btn.addEventListener('click', () => {
                    // Collapse all others
                    allCards.forEach(otherCard => {
                        if (otherCard !== card) {
                            const otherDetails = otherCard.querySelector('.class-details');
                            const otherBtn = otherCard.querySelector('.show-details-btn');
                            if (otherDetails) otherDetails.style.display = 'none';
                            if (otherBtn) otherBtn.textContent = 'Show Details';
                        }
                    });
                    // Toggle this one
                    if (details.style.display === 'block') {
                        details.style.display = 'none';
                        btn.textContent = 'Show Details';
                    } else {
                        details.style.display = 'block';
                        btn.textContent = 'Hide Details';
                    }
                });
            }
        });
    }

    createClassCard(classInfo) {
        const abilitiesHTML = classInfo.abilities.map(ability => {
            const levelBadge = `<span class="ability-level">Level ${ability.level}</span>`;
            return `
                <li class="ability-item">
                    <div class="ability-header" onclick="toggleAbilityDescription(this)">
                        <h5 class="ability-name">${ability.name}</h5>
                        <span class="toggle-icon">▼</span>
                    </div>
                    <p class="ability-description collapsed">${ability.description}</p>
                </li>
            `;
        }).join('');

        // Get class-specific icon
        const classIcon = this.getClassIcon(classInfo.name);

        // Get extra details
        const details = CLASS_DETAILS[classInfo.name] || null;
        let detailsHTML = '';
        if (details) {
            detailsHTML = `
                <div class="class-details" style="display:none;">
                  <div class="class-details-row"><strong>Damage Dice:</strong> <span>${details["Damage Dice"]}</span></div>
                  <div class="class-details-row"><strong>Recovery Dice:</strong> <span>${details["Recovery Dice"]}</span></div>
                  <div class="class-details-row"><strong>Speed Modifier:</strong> <span>${details["Speed Modifier"]}</span></div>
                  <div class="class-details-row"><strong>Skills by Level:</strong></div>
                  <table class="skills-by-level-table">
                    <thead><tr><th>Level</th><th>Skills</th></tr></thead>
                    <tbody>
                      ${Object.entries(details["Skills by Level"]).map(([level, val]) => `<tr><td>${level}</td><td>${val}</td></tr>`).join('')}
                    </tbody>
                  </table>
                </div>
            `;
        }

        return `
            <div class="class-card" data-class="${classInfo.name.toLowerCase()}">
                <div class="class-header" onclick="toggleClassAbilities(this)">
                    <h3 class="class-name">${classInfo.name}</h3>
                    <div class="class-header-right">
                        <div class="class-icon">
                            <span class="class-symbol">${classIcon}</span>
                        </div>
                        <span class="class-toggle-icon">▼</span>
                    </div>
                </div>
                <div class="class-content collapsed">
                    <h4 class="abilities-title">Class Abilities</h4>
                    <ul class="abilities-list">
                        ${abilitiesHTML}
                    </ul>
                    ${details ? `<button class="show-details-btn">Show Details</button>${detailsHTML}` : ''}
                </div>
                <div class="class-footer">
                    <span class="ability-count">${classInfo.abilities.length} abilities</span>
                </div>
            </div>
        `;
    }

    animateCards() {
        const cards = this.container.querySelectorAll('.class-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';

            setTimeout(() => {
                card.style.transition = 'all 0.6s ease-out';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // Method to update data and re-render
    async updateData() {
        await this.loadClassData();
        this.renderClasses();
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', async function() {
    const renderer = new ClassDataRenderer();

    // Load and render class data
    await renderer.loadClassData();
    renderer.renderClasses();

    // Make renderer available globally for potential updates
    window.classRenderer = renderer;
});

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects and click handlers
    document.addEventListener('click', function(e) {
        if (e.target.closest('.class-card')) {
            const card = e.target.closest('.class-card');
            card.classList.toggle('expanded');
        }
    });

    // Add search functionality
    const searchInput = document.getElementById('class-search');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.class-card');

            cards.forEach(card => {
                const className = card.querySelector('.class-name').textContent.toLowerCase();
                const abilities = Array.from(card.querySelectorAll('.ability-item'))
                    .map(item => {
                        const abilityName = item.querySelector('.ability-name').textContent.toLowerCase();
                        const abilityDesc = item.querySelector('.ability-description').textContent.toLowerCase();
                        return abilityName + ' ' + abilityDesc;
                    })
                    .join(' ');

                const matches = className.includes(searchTerm) || abilities.includes(searchTerm);
                card.style.display = matches ? 'block' : 'none';
            });
        });
    }
});

// Function to toggle ability descriptions
function toggleAbilityDescription(abilityHeader) {
    const abilityItem = abilityHeader.closest('.ability-item');
    const description = abilityItem.querySelector('.ability-description');
    const toggleIcon = abilityHeader.querySelector('.toggle-icon');
    
    if (description.classList.contains('collapsed')) {
        description.classList.remove('collapsed');
        toggleIcon.textContent = '▲';
    } else {
        description.classList.add('collapsed');
        toggleIcon.textContent = '▼';
    }
}

// Function to toggle class abilities visibility
function toggleClassAbilities(classHeader) {
    const classCard = classHeader.closest('.class-card');
    const classContent = classCard.querySelector('.class-content');
    const toggleIcon = classHeader.querySelector('.class-toggle-icon');
    
    // If this class is already expanded, just collapse it
    if (!classContent.classList.contains('collapsed')) {
        classContent.classList.add('collapsed');
        toggleIcon.textContent = '▼';
        return;
    }
    
    // Close all other class contents first
    const allClassContents = document.querySelectorAll('.class-content');
    const allToggleIcons = document.querySelectorAll('.class-toggle-icon');
    
    allClassContents.forEach((content, index) => {
        content.classList.add('collapsed');
        allToggleIcons[index].textContent = '▼';
    });
    
    // Now expand only the clicked class
    classContent.classList.remove('collapsed');
    toggleIcon.textContent = '▲';
    
    // Ensure all ability descriptions within this class start collapsed
    const abilityDescriptions = classContent.querySelectorAll('.ability-description');
    const toggleIcons = classContent.querySelectorAll('.toggle-icon');
    abilityDescriptions.forEach(desc => desc.classList.add('collapsed'));
    toggleIcons.forEach(icon => icon.textContent = '▼');
}
  