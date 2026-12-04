// priority: 690

// Empty smelting/blasting recipe sets also retire found or previously placed furnaces.
ServerEvents.recipes(event => {
  // The complete profile subsequently replaces this caster with the Polyphase Casting Basin.
  event.replaceInput({id: 'minecraft:workbench/glassblower'}, 'minecraft:blast_furnace', 'mariculture:block_caster')

  // Removing ingredient uses also catches furnace-based vehicles and upgrades.
  event.remove({output: 'minecraft:furnace'})
  event.remove({output: 'minecraft:blast_furnace'})
  event.remove({input: 'minecraft:furnace'})
  event.remove({input: 'minecraft:blast_furnace'})
  event.remove({type: 'minecraft:smelting'})
  event.remove({type: 'minecraft:blasting'})

  // These foods lack native campfire/smoker alternatives.
  const food = [
    ['animalhusbandry:raw_chevon', 'animalhusbandry:cooked_chevon'],
    ['animalhusbandry:golden_beef', 'animalhusbandry:cooked_golden_beef'],
    ['minecraft:egg', 'animalhusbandry:fried_egg']
  ]
  food.forEach((pair, i) => {
    event.custom({type: 'minecraft:campfire_cooking', category: 'food', ingredient: {item: pair[0]}, result: {id: pair[1]}, experience: 0.1, cookingtime: 600}).id('carbonbound:thermal/animal_campfire_' + i)
    event.custom({type: 'minecraft:smoking', category: 'food', ingredient: {item: pair[0]}, result: {id: pair[1]}, experience: 0.1, cookingtime: 100}).id('carbonbound:thermal/animal_smoking_' + i)
  })
  const pigments = [
    ['artist_conk','brown'], ['beefsteak_fungus','magenta'],
    ['blue_glowshroom_item','blue'], ['cinnamon_bracket','purple'],
    ['dyers_polypore','yellow'], ['green_glowshroom_item','lime'],
    ['henofthe_woods','yellow'], ['lingzhi_mushroom','brown'],
    ['lobster_mushroom','red'], ['oyster_mushroom','lime'],
    ['pink_glowshroom_item','magenta'], ['turkey_tail','brown'],
    ['werewere_kokako','light_blue'], ['witchs_butter','yellow'],
    ['wood_blewit','purple']
  ]
  pigments.forEach(pair => {
    event.custom({type: 'farmersdelight:cutting', ingredients: [{item: 'mushroomquest:' + pair[0]}], tool: {tag: 'c:tools/knife'}, result: [{item: {id: 'minecraft:' + pair[1] + '_dye', count: 1}}]}).id('carbonbound:pigments/' + pair[0])
  })
  ;[
    ['aquaculture:jellyfish','minecraft:slime_ball'],
    ['naturalist:hide','minecraft:leather'],
    ['upgrade_aquatic:embedded_ammonite','minecraft:nautilus_shell']
  ].forEach((pair, i) => {
    event.custom({type: 'farmersdelight:cutting', ingredients: [{item: pair[0]}], tool: {tag: 'c:tools/knife'}, result: [{item: {id: pair[1], count: 1}}]}).id('carbonbound:thermal/manual_recovery_' + i)
  })
  const ceramics = [
    ['minecraft:stone','minecraft:smooth_stone',800],
    ['minecraft:stone_bricks','minecraft:cracked_stone_bricks',800],
    ['minecraft:cobbled_deepslate','minecraft:deepslate',600],
    ['minecraft:deepslate_bricks','minecraft:cracked_deepslate_bricks',800],
    ['minecraft:deepslate_tiles','minecraft:cracked_deepslate_tiles',800],
    ['minecraft:sandstone','minecraft:smooth_sandstone',800],
    ['minecraft:red_sandstone','minecraft:smooth_red_sandstone',800],
    ['minecraft:quartz_block','minecraft:smooth_quartz',800],
    ['minecraft:basalt','minecraft:smooth_basalt',800],
    ['minecraft:netherrack','minecraft:nether_brick',800],
    ['minecraft:nether_bricks','minecraft:cracked_nether_bricks',800],
    ['minecraft:polished_blackstone_bricks','minecraft:cracked_polished_blackstone_bricks',800],
    ['minecraft:wet_sponge','minecraft:sponge',600],
    ['minecraft:chorus_fruit','minecraft:popped_chorus_fruit',600],
    ['minecraft:cactus','minecraft:green_dye',600],
    ['minecraft:sea_pickle','minecraft:lime_dye',600],
    ['minecraft:clay','minecraft:terracotta',800],
    ['meadow:cobbled_limestone','meadow:limestone',600],
    ['meadow:chiseled_limestone','meadow:polished_limestone',800],
    ['meadow:limestone_bricks','meadow:cracked_limestone_bricks',800],
    ['mariculture:limestone','mariculture:smooth_limestone',800],
    ['naturalist:shellstone','naturalist:smooth_shellstone',800],
    ['minecraft:mossy_cobblestone','regions_unexplored:mossy_stone',600],
    ['minecraft:packed_mud','environmental:smooth_mud',600],
    ['regions_unexplored:barrel_cactus','minecraft:green_dye',600],
    ['regions_unexplored:saguaro_cactus','minecraft:green_dye',600],
    ['minecraft:water_bucket','spelunkery:salt_bucket',1200]
  ]
  // Clay-to-terracotta is already provided by carbonbound:primitive/terracotta.
  ceramics.filter(pair => pair[0] !== 'minecraft:clay').forEach((pair,i) => {
    event.custom({type: 'minecraft:campfire_cooking', category: 'misc', ingredient: {item: pair[0]}, result: {id: pair[1]}, experience: 0, cookingtime: pair[2]}).id('carbonbound:thermal/nonmetal_' + i)
  })
  const glazeColors = [
    'white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray',
    'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black'
  ]
  glazeColors.forEach(color => {
    event.custom({
      type: 'minecraft:campfire_cooking', category: 'misc',
      ingredient: {item: 'minecraft:' + color + '_terracotta'},
      result: {id: 'minecraft:' + color + '_glazed_terracotta'},
      experience: 0, cookingtime: 800
    }).id('carbonbound:thermal/glaze_' + color)
  })
  event.custom({type: 'minecraft:campfire_cooking', category: 'misc', ingredient: {item: 'croptopia:water_bottle'}, result: {id: 'croptopia:salt'}, experience: 0, cookingtime: 600}).id('carbonbound:thermal/evaporated_salt')
  event.shapeless('cookingforblockheads:recipe_book', ['minecraft:book', 'minecraft:bowl']).id('carbonbound:thermal/cooking_guide')
  event.shapeless('cookingforblockheads:recipe_book', ['cookingforblockheads:no_filter_edition']).id('carbonbound:thermal/cooking_guide_filtered')
})
