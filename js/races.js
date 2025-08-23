// Race data loader and renderer
class RaceDataRenderer {
    constructor() {
        this.racesData = null;
        this.container = null;
        this.filteredRaces = null;
    }

    async loadRaceData() {
        try {
            // Try to fetch from JSON file first
            const response = await fetch('race_data.json');
            if (response.ok) {
                this.racesData = await response.json();
                console.log('Loaded race data from JSON file:', this.racesData);
                return this.racesData;
            }
        } catch (error) {
            console.log('Could not load from JSON file, using embedded data');
        }

        // Fallback to embedded data - using the complete race data from your description
        console.log('Using embedded race data');
        this.racesData = {
            "races": [
                {
                    "name": "Human",
                    "image": "img/races/human.jpg",
                    "physical": {
                        "age": "80-90 years old",
                        "size": "1.5m-1.8m",
                        "speed": "5 SQ",
                        "language": "Common"
                    },
                    "features": {
                        "physical": "Humans being the first Mortal creation of O have set the standard for Humanoid creatures appearances and the other races that came after them. Their skin colors range from pale white to black, while naturally their hair color is shades of brown, gold, red and black. However due to millennia of existence mutations and changes happened giving different colors to hair and eyes that eventually became part of the norm. Humans are capable of mating and reproducing with many races and creatures due to their genetic capability of adapting and merging with other genes.",
                        "cultural": "Humans live almost everywhere in large and small communities but they prefer living in large cities and countries. They are the most present race across all continents and are able to coexist with almost every race. Humans are a very innovative race, they build and invent tools and items to make their life easier. They dedicate most of their lives to their studies. They are the leading race that harnessed the natural resources, thus the most that contributed to the technological evolution of the world."
                    },
                    "racialBonus": [
                        "Add 1 point to 1 of the 3 substat of each of the Dexterity, Logic and Charisma stats.",
                        "Gain advantage when dealing with technological tools.",
                        "Add 2 points to Max MP each level up",
                        "Add +1 modifier to Mechanical Tool and Alchemical Consumables crafting"
                    ]
                },
                {
                    "name": "Elf",
                    "image": "img/races/elf.jpg",
                    "physical": {
                        "age": "750-900 years old",
                        "size": "1.5m-1.8m",
                        "speed": "5 SQ",
                        "language": "Common, Elvish"
                    },
                    "features": {
                        "physical": "Elves share a lot of physical similarities with humans. Distinguished with their long pointy ears and their long hair. They have pale skin and the hair color ranges from golden to silver and white hair. Their bodies are thin and light to accommodate their lifestyle, for that it takes longer for an elf to build muscle mass and volume. Elves don't sleep much and they are capable of having their long night's sleep in just 4 hours.",
                        "cultural": "Elves live longer than the other races so they tend to take things slowly. Although their bodies mature around the same age as humans and are considered adults, they only claim complete adulthood at the age of 100. Elves that live away from their communities don't go by this and claim adulthood at the age of 18-20 when their bodies start to age very slowly. Elves are really good hunters and they consider the hunt as a very honorable profession and necessary for survival as they used and still live in the wilds. They are very knowledgeable about nature and good with handling animals"
                    },
                    "racialBonus": [
                        "You get 1 point in Weapon Proficiency and access to Bow and Dagger weapon art on Weapon Art Tree LV3",
                        "Gain 3 points in Aura",
                        "Gain advantage in rolls against psychological effects",
                        "Gain advantage on perception in natural terrains",
                        "Gain advantage when dealing with animals"
                    ]
                },
                {
                    "name": "Dwarf",
                    "image": "img/races/dwarf.jpg",
                    "physical": {
                        "age": "300-350 years old",
                        "size": "1.2m-1.5m",
                        "speed": "4 SQ",
                        "language": "Common, Dwarvish"
                    },
                    "features": {
                        "physical": "Dwarves may look similar to humans but they are smaller in size with broad bodies, dense bone structure and well built muscle mass. They have rounder ears and bigger noses in larger heads. Their skin color is mostly bronze to brown and their hair color leans to the darker colors or reddish. The males grow thick facial hair that hides their mouths in most cases. Dwarves have very solid teeth and unique digestive system that allows them to consume rocks as food",
                        "cultural": "Dwarves as a race love building, and making stuff out of metal and stone. They are known as the best craftsmen when it comes to making armors and weapons or building structures and houses. They are very knowledgeable about all types of metal and minerals and they make sure they pass on their knowledge to the next generations. They are very proud of their makings and aspire to create and build even better. Dwarves are blessed with tough strong bodies despite their size. Their bodies are what allows them to move easily in heavy armor with heavy weaponry. They have great stamina and are resistant to poisons and toxins."
                    },
                    "racialBonus": [
                        "You get 1 point in Weapon Proficiency and access to Axe and Hammer weapon art on Weapon Art Tree LV3",
                        "Add 3 point to Toughness",
                        "Gain resistance to poison damage",
                        "Gain advantage when rolling on knowledge regarding minerals or metals",
                        "Add +1 modifier to Weapon and Armor crafting"
                    ]
                },
                {
                    "name": "Dragonborn",
                    "image": "img/races/dragonborn.jpg",
                    "physical": {
                        "age": "70-80 years old",
                        "size": "1.8m-2m",
                        "speed": "5 SQ",
                        "language": "Common, Draconic"
                    },
                    "features": {
                        "physical": "Dragonborns are a Humanoid dragon-like race. Dragonborn feet ended with three strong talon-like claws with a fourth claw in the back, while their hands were similar with three claws with a thumb replacing the rear claw. A dragonborn's head featured a blunt snout, a strong brow, and reptilian frills on the cheeks and ears. On the back of the head, a crest of hornlike scales formed what resembled a mess of ropy hair. Their scales are of different colors and they also possess a tail. Dragonborns also have a sack in front of their lungs that stocks up natural elemental energy, they can use for their breath weapon.",
                        "cultural": "Dragonborns have strong ties to magic and mysticism in their bodies as well as in their cultures. Being created from the image of Humans and Dragons alike the Dragonborns have a mixture of values from both races. Their natural affinity for magic drives their curiosity to discover and create more. Dragonborns are more religious in nature, always trying to follow a faith and build a community around it. They also value promises and the act of keeping one's word and not breaking an oath."
                    },
                    "racialBonus": [
                        "Add 2 point to Casting",
                        "Increase maximum SP by 2 every level",
                        "Gain a Breath Weapon that deals 2d6 damage to a creature in a range of 1 SQ if it fails the Acrobatics roll to dodge it. Increase the damage by d6 every upgrade level. The type of damage is chosen by the player from the following types: Fire, Lightning, Acid, Poison, Cold",
                        "Gain resistance to the type of damage of your Breath Weapon."
                    ]
                },
                {
                    "name": "Goliath",
                    "image": "img/races/goliath.jpg",
                    "physical": {
                        "age": "80-90 years old",
                        "size": "2.1m-2.5m",
                        "speed": "6 SQ",
                        "language": "Common, Giant"
                    },
                    "features": {
                        "physical": "Goliaths are tall and large humanoids. They have a developed muscle structure with a skin of gray or brown colored often covered in darker tattoo like patterns. The skin is rough to the touch. Goliaths' muscle mass is naturally developed regardless of if they have trained or not, making them physically strong by nature.",
                        "cultural": "The Goliath race is very proud and they have tendencies to do heroic acts and achieve legendary feats. For them a nation is built on the glory and success of each individual and so they are rewarded for it. They value loyalty and trust and one's achievement. The history of a Gooliath is as important if not more as his current endeavors."
                    },
                    "racialBonus": [
                        "Add 2 point to Strength",
                        "Add 2 point to Intimidation",
                        "Add 2 point to weapon proficiency on Vitality based weapons",
                        "You can carry more weight in your inventory (up to 25 slots) without reducing movement speed"
                    ]
                },
                {
                    "name": "Beastman",
                    "image": "img/races/beastman.jpg",
                    "physical": {
                        "age": "80-90 years old",
                        "size": "1.5m-1.8m",
                        "speed": "5 SQ",
                        "language": "Common"
                    },
                    "features": {
                        "physical": "Beastmen have very different and varied physical appearances depending on their ancestry and blood. But in general they mix between apparent bestial features in a humanoid form. Beastmen are also divided in appearance between pureblooded and mixed blood. Purebloods are characterized by their more bestial features while the mixed blood have human faces and appearance mixed with beastail features such as ears, tail, horns… Mixed bloods are a result of interracial marriages that created a variation of the bloodline yet it still keeps the traits of the same pureblood parent aside from the appearance. Beastmen have keen senses in hearing and smelling they can rely on even more than vision.",
                        "cultural": "Beastmen are very family oriented and prefer to live alongside those of the same blood type. Their families are usually large in numbers. They tend to travel more and change living locations depending on the seasons but some prefer to stay in the same settlements. They are tough in both mind and body and known for their resilient nature and their sharp senses."
                    },
                    "racialBonus": [
                        "Add 3 point to Toughness",
                        "Add 3 point to Willpower",
                        "Increase Max HP by 2 every level up",
                        "Gain Darkvision"
                    ]
                },
                {
                    "name": "Orc",
                    "image": "img/races/orc.jpg",
                    "physical": {
                        "age": "65-75 years old",
                        "size": "1.7m-2m",
                        "speed": "5 SQ",
                        "language": "Common, Orcish"
                    },
                    "features": {
                        "physical": "Orcs have stooped builds, grayish skin, and coarse black hair, with low foreheads, reddish eyes, and faces of porcine appearance that featured large lower canines similar to a boar's tusks. They also had wolf-like ears that were pointed on the ends. Orcs have rough facial features that are a result of their innate brutal nature, and this adds to their intimidating aura and appearance.",
                        "cultural": "Orcs are wild in nature, they are a tribal society that is not heavily reliant on blood relations. They idolize the strong and the powerful and that's how they base their hierarchies on. The Orcs take combat so seriously and they are known for their brutality in battle coming from their inner strength. This is what makes them as a race very favorable in winning a battle on the physical and psychological level."
                    },
                    "racialBonus": [
                        "Add 4 points to Intimidation",
                        "Gain +2 in normal attack damage",
                        "If you get a critical damage in a normal attack you get to roll an additional damage dice for extra damage."
                    ]
                },
                {
                    "name": "Tiefling",
                    "image": "img/races/tiefling.jpg",
                    "physical": {
                        "age": "90-100 years old",
                        "size": "1.5m-1.7m",
                        "speed": "5 SQ",
                        "language": "Common, Infernal"
                    },
                    "features": {
                        "physical": "Tieflings have similar builds to humans with horns that extend to the back and a tail. They also have different skin colors, from grey, to blue or purple and red. They also have black, gold, white or red pupiless colored eyes. Tieflings have warm bodies even in the coldest weather. Despite the fact they still feel cold in very low temperatures the warmth of their skin never fades.",
                        "cultural": "Tieflings are very charismatic as beings that one can't help but be attracted to by their physical or psychological aura. Though some fear their ability to seduce and persuade, most of them don't take advantage of their gift. Tieflings mostly don't have any sense of belonging. Tiefling communities are very rare as most prefer seek independence or living among other races"
                    },
                    "racialBonus": [
                        "Add 3 points to Persuasion",
                        "Gain resistance to Fire damage",
                        "Gain Darkvision"
                    ]
                },
                {
                    "name": "Merman",
                    "image": "img/races/merman.jpg",
                    "physical": {
                        "age": "900-1000 years old",
                        "size": "1.5m-2.1m",
                        "speed": "5 SQ",
                        "language": "Common, Aquan"
                    },
                    "features": {
                        "physical": "The Mermen have a distinctive appearance. They have long slender legs, a skin of blue, green or brownish color. They also have gills to breathe underwater and a web of skin between their fingers that allows them to swim comfortably and fast. They feel more comfortable around water and they have to spend at least a few hours in it on a regular basis.",
                        "cultural": "Mermen are a very proud race and they are very social and easy going. They love to build big cities and live in large communities. This is coming from their marine nature as the vast oceans and seas allows them to build a lot. They value beauty and the arts, but they mostly prefer living underwater. This is why their in-land communities are smaller and rarer than their underwater ones"
                    },
                    "racialBonus": [
                        "You get 1 point in Weapon Proficiency and access to Spear and Trident weapon art on Weapon Art Tree LV3",
                        "Gain the ability to breath underwater",
                        "Double movement speed while swimming",
                        "Gain the ability to regenerate D12 HP and MP every 2 turns spent in a body of water that cover at least half your size",
                        "Gain resistance to Water damage"
                    ]
                },
                {
                    "name": "Lizardfolk",
                    "image": "img/races/lizardfolk.jpg",
                    "physical": {
                        "age": "50-60 years old",
                        "size": "1.6m-1.9m",
                        "speed": "5 SQ",
                        "language": "Common"
                    },
                    "features": {
                        "physical": "Lizardfolks are reptilian humanoids with scale covered skin, with green, gray, brown or black color. They have sharp teeth and claws as well as a long tail. Due to their physiology they prefer damp locations such as river sides or swamps. Lizardfolks have regenerative capabilities. They are eventually capable of regrowing limbs but it might take longer. Female Lizardfolks get pregnant with the egg of their babies. When the time comes the egg is laid and the baby emerges within seconds.",
                        "cultural": "Lizardfolks are a tribal race that value blood relations and familial ties. They seek to always leave a legacy for their descendants and to continue following the will of their ancestors. Lizardfolk are a race that really values wealth and treasures. For them, owning treasures and rare items is what makes a member of their tribe in a high standing. They usually don't sell or exchange their treasures for their values; it is never about money but about the quantity and the quality of their possessions. They also don't buy treasures as it is against their principles. But they travel and adventure to find them."
                    },
                    "racialBonus": [
                        "Add 4 points to Toughness",
                        "Gain Poison damage resistance",
                        "Regenerate D6 HP every turn"
                    ]
                },
                {
                    "name": "Fairy",
                    "image": "img/races/fairy.jpg",
                    "physical": {
                        "age": "650-800 years old",
                        "size": "1m-1.2m",
                        "speed": "6 SQ",
                        "language": "Common, Sylvan"
                    },
                    "features": {
                        "physical": "Fairies are small in size with slender bodies and pointed ears similar to elves. They have bug-like wings attached to their backs that allow them to fly. Fairies have skin colors similar to that of humans as well as greenish and blueish skin. They also have a wide variety of wing shapes",
                        "cultural": "Fairies by nature are a peaceful race. They rarely involve themselves in combat or conflict unless necessary. They are very agile and dexterous and they love to play pranks and tricks on other creatures. Fairies usually inhabit forests. They build their homes inside giant trees, on top of them or hanging from them. They are used to living in the wilds and their preferred food is vegetarian sources. They are also known for being really proficient in cooking"
                    },
                    "racialBonus": [
                        "Add 3 points to Acrobatics",
                        "Gain flying speed equal to movement speed if you're not wearing medium or heavy armor",
                        "Regenerate D6 MP every turn"
                    ]
                },
                {
                    "name": "Firbolg",
                    "image": "img/races/firbolg.jpg",
                    "physical": {
                        "age": "450-500 years old",
                        "size": "3.2m-3.5m",
                        "speed": "5 SQ",
                        "language": "Common, Giant, Elvish"
                    },
                    "features": {
                        "physical": "Firbolgs are tall, large humanoids, with wide bovine faces, big noses and long pointy ears. They have thick hair and thick bears for the males. Their skin color is shade of blue and purple while the hair color ranges from brown to red",
                        "cultural": "Firbolgs live in family-oriented clan-based society. They prefer to build their settlements in remote hilly areas and tend to avoid living in large cities. That's why most Firbolgs would travel and settle afar when their hometown gets crowded. They are honest in nature and do not like deceiving and lying. They are also introverted and don't like mixing with other communities especially of different races. They are well connected to the arcane and good at combining magic with their physical strength."
                    },
                    "racialBonus": [
                        "Add 2 points to Strength",
                        "Add 2 points to Casting",
                        "Regenerate D6 SP every turn"
                    ]
                },
                {
                    "name": "Dryad",
                    "image": "img/races/dryad.jpg",
                    "physical": {
                        "age": "1000-1200 years old",
                        "size": "1.5m-1.8m",
                        "speed": "5 SQ",
                        "language": "Common, Sylvan"
                    },
                    "features": {
                        "physical": "Dryads are plants like humanoids. They usually have green skin or sometimes brown or yellow. Instead of hair they have leaves covering their heads and their bodies. Some Dryads have vines or petals instead of leaves as hair. Female Dryads don't get pregnant, instead they plant a fertilized seed of theirs in the soil and nurture it with water until it grows into a burgeon and then blooms into a flower containing their offspring.",
                        "cultural": "Dryads are in tune with the flora, living only in forests, grassland or swamps. They don't build homes, instead they shape the natural environment around them to create shelters for themselves from the trees and big plants. They are protectors of the flora and don't tolerate abuse to plants and trees. Much like cultures where hunted prey is treated with respect for giving food and resources to the hunter, the Dryads have their cultural rituals or religious prayers to give to the plants they consume. They are very knowledgeable about plants and their effects as well."
                    },
                    "racialBonus": [
                        "Add 3 points to Compassion",
                        "Increase Floral damage dealt by D10",
                        "Gain Floral damage resistance",
                        "Add +1 modifier for Medicinal Consumables crafting"
                    ]
                },
                {
                    "name": "Machinus",
                    "image": "img/races/machinus.jpg",
                    "physical": {
                        "age": "170-200 years old",
                        "size": "1.8m-2m",
                        "speed": "5 SQ",
                        "language": "Common"
                    },
                    "features": {
                        "physical": "Machinus are humanoid with mechanical features. They have a hard skin covering their bodies. The skin is either metallic, stone or made of hard wood. Their skeletons are made of the same matter and their muscles are made of leather or wooden fibres. The Machinus lack digestive and breathing organs as they don't eat or breath. But they have a heart-like organ called a core that powers their being and pumps oil like substance that is considered their blood. Despite their machine-like appearance, the Machinus are not machines or constructs but are sentient living beings that possess a soul and partially organic brain and heart. However they are incapable of reproducing with other races only by themselves. Two Machinus of opposite genders can create a core inside the female's body. After its development the core is then buried inside a mass of solid matter similar to that of the parent's skin. The core then develops further within the shell to create a newborn Machinus. Machinus continue to consume solid matter in their first 10 years to grow their bodies and then they stop.",
                        "cultural": "Machinus are very rational and literal beings. Even if capable of understanding emotions they are rarely able to express them properly especially with their inability to have facial expressions. For this reason the Machinus developed the habit of communicating their current feelings and emotion in a verbal manner. As a race they thrive in big communities and seek to live with creatures aside from the fellow Machinus. But among themselves they are more likely to build nest like structures that are towers or complex buildings that are shared by even hundreds of other Machinus"
                    },
                    "racialBonus": [
                        "Add 4 points to Toughness",
                        "Increase Max HP by 5%",
                        "Gain resistance to Psychic damage"
                    ]
                },
                {
                    "name": "Devan",
                    "image": "img/races/devan.jpg",
                    "physical": {
                        "age": "140-160 years old",
                        "size": "1.5m-2m",
                        "speed": "5 SQ",
                        "language": "Common, Celestial"
                    },
                    "features": {
                        "physical": "Devan are very similar to humans in their physical features. Their skin color can be pale, dark brown, gold, silver or emerald. Their eyes are pupiless and glow in gold, gray, white or topaz color. The Devan have some of the divinity in their bodies which allows them to glow in light when needed as a bodily function.",
                        "cultural": "Devan are solitary and don't live in large communities, they mostly live in smaller ones or by themselves among other races or communities. Their divine ancestry make them sought by others, especially the religious. Despite being physically attractive, the attraction to the Devan comes in the spiritual level unlike the Tieflings. Devan are also driven by a sense of duty and the need to protect the faith of those around them much like angels."
                    },
                    "racialBonus": [
                        "Add 4 points to Aura",
                        "Add 3 points to Emotion",
                        "Gain Divine damage resistance",
                        "Increase Divine damage dealt by D10"
                    ]
                },
                {
                    "name": "Avia",
                    "image": "img/races/avia.jpg",
                    "physical": {
                        "age": "60-70 years old",
                        "size": "1.5m-1.8m",
                        "speed": "5 SQ",
                        "language": "Common"
                    },
                    "features": {
                        "physical": "Avias have a human looking face and torso. Their arms and legs are talons with their upper part covered in feathers and their fingers end with sharp claws. They have large wings on their backs extending up to 2m each allowing them to fly in the air. The Avia don't get pregnant, instead they lay an egg that takes up to 3 months to hatch.",
                        "cultural": "Avias are cheerful people and very festive. They are welcoming and curious and love to share what they have. They live in large communities and big families. They build their houses on top of his structures. Their homes are usually tower like buildings with the first 3 to 4 meters being just the base. They prefer to live in the mountains and high places. They also have a dislike for small enclosed places and caves."
                    },
                    "racialBonus": [
                        "You get 1 point in Weapon Proficiency and access to Javelin and Throwable Weapons weapon art on Weapon Art Tree LV3",
                        "Gain flying speed equal to movement speed if you're not wearing heavy armor, and an elevation for up to 3 SQ",
                        "Gain Wind damage resistance"
                    ]
                },
                {
                    "name": "Aetherial",
                    "image": "img/races/aetherial.jpg",
                    "physical": {
                        "age": "80-90 years old",
                        "size": "1.5m-1.8m",
                        "speed": "5 SQ",
                        "language": "Common, Spirit"
                    },
                    "features": {
                        "physical": "Aetherials are spiritual beings with a physical body. They have similar features to humans with translucent glowing skin of different colors, pupiless white eyes and silver colored hair. Aetherial have regular organs that are visible if one looks through their skin. However their bodies are also their souls, when an Aetherial dies their body disappears as well swimming to the underworld.",
                        "cultural": "Aetherials as a race are in touch with the spirits and the realm of the Underworld. While it said they originate from there and they have ancestries tied to creatures of the Underworld, they live in the Earth realm as a humanity race. Shamanism plays a great role in their lives and they are good at harnessing the power of the spirits and proficient in ways to deter the evil ones. Aetherials don't look at death with a negative outlook and most don't fear it at all. For them it's a transition to a second phase in existence that continues in the Underworld."
                    },
                    "racialBonus": [
                        "Add 2 points to 1 of the 3 substat of each of the Charisma and Empathy stats.",
                        "Increase Spiritual damage dealt by D10",
                        "Gain Spiritual damage resistance"
                    ]
                },
                {
                    "name": "Hobgoblin",
                    "image": "img/races/hobgoblin.jpg",
                    "physical": {
                        "age": "80-90 years old",
                        "size": "1.5m-1.8m",
                        "speed": "5 SQ",
                        "language": "Common, Goblin"
                    },
                    "features": {
                        "physical": "Hobgolbins are tall goblinoids sharing the features of goblins with a human-like physique. Their skin color is either red, orange or green. Hobgoblins have a high adaptability to different types of weather and they are capable of living even in the harshest environment.",
                        "cultural": "Hobgolbins are smarter and more advanced than goblins however they still have savagery in their day to day habits. They mostly live in large camps under a chief who is usually the oldest. They are rowdy, wild and violent. Hobgoblins are good at hunting, but sometimes they resort to looting and raiding. They rarely adopt agriculture in their camps. They live and move in great numbers and they prefer working together in large groups and in complete coordination despite their nature. Hobgoblins are capable of commanding and leading other kinds of goblinoids and drawing them into their ranks."
                    },
                    "racialBonus": [
                        "Add 2 points to Deception",
                        "Gain Darkvision",
                        "Increase normal attack damage by 1 for each ally within 2 SQ of you"
                    ]
                },
                {
                    "name": "HalfBlood",
                    "image": "img/races/halfblood.jpg",
                    "physical": {
                        "age": "Varies by parent races",
                        "size": "Varies by parent races",
                        "speed": "Varies by parent races",
                        "language": "Common + parent languages"
                    },
                    "features": {
                        "physical": "HalfBloods are characters with parents of different races. Their child receives racial features from both parents. When building your character your GM will get to pick what racial features you can get from each parent. Some of the Halfblood's parents belong to other races; they gain these following racial features with some of the racial features of the other parent.",
                        "cultural": "HalfBloods inherit cultural traits from both parent races, creating unique hybrid cultures and perspectives."
                    },
                    "racialBonus": [
                        "Vampire: Gain Darkvision, Recover 3D8 HP when you consume at least 1 Liter of blood",
                        "Elemental: Gain resistance of your element, Increase damage dealt with your element by D10",
                        "Demon: Gain resistance to Fire damage, Increase HP by 2 every 2 level ups",
                        "Angel: Gain resistance to Radiant damage, Increase Healing Skills and abilities by D8",
                        "Dragon: Increase SP by 2 every 2 level ups, Increase damage dealt with magic spells by D10"
                    ]
                }
            ]
        };

        this.filteredRaces = this.racesData.races;
        return this.racesData;
    }

    renderRaces(containerId = 'races-container') {
        this.container = document.getElementById(containerId);
        if (!this.container) {
            console.error('Container not found:', containerId);
            return;
        }

        console.log('Rendering races. Total races:', this.filteredRaces ? this.filteredRaces.length : 'undefined');
        console.log('Filtered races:', this.filteredRaces);

        if (!this.filteredRaces || !this.filteredRaces.length) {
            this.container.innerHTML = '<p class="error-message">No races found matching your search.</p>';
            return;
        }

        const racesHTML = this.filteredRaces.map(raceInfo =>
            this.createRaceCard(raceInfo)
        ).join('');

        this.container.innerHTML = `
            <div class="races-grid">
                ${racesHTML}
            </div>
        `;

        // Add animation on load
        this.animateCards();
    }

    createRaceCard(raceInfo) {
        const racialBonusHTML = raceInfo.racialBonus.map(bonus => 
            `<li class="bonus-item">${bonus}</li>`
        ).join('');

        // Debug logging
        console.log(`Creating card for ${raceInfo.name} with image: ${raceInfo.image}`);

        return `
            <div class="race-card" data-race="${raceInfo.name.toLowerCase()}">
                <div class="race-header" onclick="toggleRaceDetails(this)">
                    <div class="race-image-container">
                        <img src="${raceInfo.image}" alt="${raceInfo.name}" class="race-image" 
                             onerror="this.src='img/races/placeholder.jpg'; console.log('Image failed to load:', this.src);"
                             onload="console.log('Image loaded successfully:', this.src)">
                    </div>
                    <h3 class="race-name">${raceInfo.name}</h3>
                    <span class="race-toggle-icon">▼</span>
                </div>
                <div class="race-content collapsed">
                    <div class="race-physical">
                        <h4 class="section-title">Physical Characteristics</h4>
                        <div class="physical-grid">
                            <div class="physical-item">
                                <span class="physical-label">Age:</span>
                                <span class="physical-value">${raceInfo.physical.age}</span>
                            </div>
                            <div class="physical-item">
                                <span class="physical-label">Size:</span>
                                <span class="physical-value">${raceInfo.physical.size}</span>
                            </div>
                            <div class="physical-item">
                                <span class="physical-label">Speed:</span>
                                <span class="physical-value">${raceInfo.physical.speed}</span>
                            </div>
                            <div class="physical-item">
                                <span class="physical-label">Language:</span>
                                <span class="physical-value">${raceInfo.physical.language}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="race-features">
                        <h4 class="section-title">Features</h4>
                        <div class="feature-section">
                            <h5 class="feature-subtitle">Physical Traits</h5>
                            <p class="feature-text">${raceInfo.features.physical}</p>
                        </div>
                        <div class="feature-section">
                            <h5 class="feature-subtitle">Cultural Traits</h5>
                            <p class="feature-text">${raceInfo.features.cultural}</p>
                        </div>
                    </div>
                    
                    <div class="race-bonus">
                        <h4 class="section-title">Racial Bonus</h4>
                        <ul class="bonus-list">
                            ${racialBonusHTML}
                        </ul>
                    </div>
                </div>
            </div>
        `;
    }

    searchRaces(query) {
        if (!query.trim()) {
            this.filteredRaces = this.racesData.races;
        } else {
            const searchTerm = query.toLowerCase();
            this.filteredRaces = this.racesData.races.filter(race => 
                race.name.toLowerCase().includes(searchTerm) ||
                race.features.physical.toLowerCase().includes(searchTerm) ||
                race.features.cultural.toLowerCase().includes(searchTerm) ||
                race.racialBonus.some(bonus => bonus.toLowerCase().includes(searchTerm))
            );
        }
        this.renderRaces();
    }

    animateCards() {
        const cards = this.container.querySelectorAll('.race-card');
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
        await this.loadRaceData();
        this.renderRaces();
    }
}

// Global function to toggle race details
function toggleRaceDetails(element) {
    const raceCard = element.closest('.race-card');
    const raceContent = raceCard.querySelector('.race-content');
    const toggleIcon = element.querySelector('.race-toggle-icon');
    
    if (raceContent.classList.contains('collapsed')) {
        raceContent.classList.remove('collapsed');
        toggleIcon.textContent = '▲';
    } else {
        raceContent.classList.add('collapsed');
        toggleIcon.textContent = '▼';
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', async function() {
    const renderer = new RaceDataRenderer();

    // Load and render race data
    await renderer.loadRaceData();
    renderer.renderRaces();

    // Set up search functionality
    const searchInput = document.getElementById('race-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            renderer.searchRaces(e.target.value);
        });
    }

    // Make renderer available globally for potential updates
    window.raceRenderer = renderer;
});
