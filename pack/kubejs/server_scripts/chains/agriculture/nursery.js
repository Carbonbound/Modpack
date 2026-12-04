// priority: 740

// Shared nursery processing; the selected profile supplies the fertilizer policy.
ServerEvents.recipes(event => {
  event.remove({type: 'farmersdelight:cutting', input: 'minecraft:hay_block'})
  event.custom({type: 'farmersdelight:cutting',
    ingredients: [{item: 'minecraft:hay_block'}], tool: {tag: 'c:tools/knife'},
    result: [{item: {id: 'farmersdelight:straw', count: 18}},
      {item: {id: 'minecraft:wheat_seeds', count: 9}}]
  }).id('conservatory:nursery/batch_thresh')
  global.carbonbound.recipes.nurseryFertilizers(event)
  event.remove({type: 'farmersdelight:cutting', input: 'productivefarming:cotton'})
  event.custom({type: 'farmersdelight:cutting',
    ingredients: [{item: 'productivefarming:cotton'}], tool: {tag: 'c:tools/knife'},
    result: [{item: {id: 'minecraft:string', count: 2}}]
  }).id('conservatory:nursery/cotton_string')
  event.remove({output: 'farmingforblockheads:feeding_trough'})
  event.shaped('farmingforblockheads:feeding_trough', ['PFP', 'PHP'], {
    P: '#minecraft:planks', F: 'farmingforblockheads:green_fertilizer', H: 'minecraft:hay_block'
  }).id('conservatory:nursery/feeding_trough')
})

ServerEvents.recipes(event => {
  event.shaped('farmersdelight:canvas', ['SS', 'SS'], {S: 'minecraft:string'}).id('carbonbound:foundation/canvas_from_string')
  event.shapeless('farmersdelight:organic_compost', ['minecraft:dirt', 'farmersdelight:straw', 'farmersdelight:straw', 'farmersdelight:tree_bark', 'farmersdelight:tree_bark', 'mariculture:fish_meal', 'mariculture:fish_meal']).id('carbonbound:foundation/fish_compost')
  event.shapeless('minecraft:waxed_copper_block', ['minecraft:copper_block', 'productivebees:wax']).id('carbonbound:foundation/wax_copper')
})

ServerEvents.recipes(event => {
  event.shaped('4x mariculture:fishing_net', ['S S', 'C C', 'S S'], { S: 'minecraft:stick', C: 'farmersdelight:canvas' }).id('carbonbound:foundation/woven_fishing_net')
  event.shapeless('minecraft:book', ['minecraft:paper', 'minecraft:paper', 'minecraft:paper', 'spore_and_stem:mycoleather']).id('carbonbound:foundation/mycoleather_book')
  event.shaped('minecraft:item_frame', ['SSS', 'SLS', 'SSS'], { S: 'minecraft:stick', L: 'spore_and_stem:mycoleather' }).id('carbonbound:foundation/mycoleather_frame')
  event.shaped('minecraft:candle', ['S', 'W'], { S: 'minecraft:string', W: 'productivebees:wax' }).id('carbonbound:foundation/wax_candle')
})
