// priority: 900

// The nursery chain calls this function; the complete profile replaces only this policy.
global.carbonbound.recipes.nurseryFertilizers = event => {
  ;['red', 'green', 'yellow'].forEach(color => {
    event.remove({output: 'farmingforblockheads:' + color + '_fertilizer'})
  })
  event.remove({type: 'farmingforblockheads:market', output: 'farmersdelight:rich_soil'})
  event.remove({type: 'farmingforblockheads:market', output: 'farmersdelight:organic_compost'})
  event.shapeless('4x farmingforblockheads:red_fertilizer', [
    'farmersdelight:rich_soil', 'minecraft:bone_meal', 'minecraft:bone_meal', 'minecraft:wheat_seeds'
  ]).id('conservatory:nursery/growth_fertilizer')
  event.shapeless('4x farmingforblockheads:green_fertilizer', [
    'farmersdelight:rich_soil', 'minecraft:bone_meal', 'minecraft:wheat_seeds', '#c:crops', '#c:crops'
  ]).id('conservatory:nursery/yield_fertilizer')
  event.shapeless('4x farmingforblockheads:yellow_fertilizer', [
    'minecraft:clay_ball', 'farmersdelight:straw', 'minecraft:dirt'
  ]).id('conservatory:nursery/stable_beds')
  event.shapeless('4x farmingforblockheads:red_fertilizer', [
    'farmersdelight:rich_soil', 'minecraft:wheat_seeds',
    'mariculture:fish_meal', 'mariculture:fish_meal', 'mariculture:fish_meal',
    'mariculture:fish_meal', 'mariculture:fish_meal'
  ]).id('carbonbound:integration/fish_growth_fertilizer')
  event.shapeless('4x farmingforblockheads:green_fertilizer', [
    'farmersdelight:rich_soil', 'minecraft:wheat_seeds', '#c:crops', '#c:crops',
    'mariculture:fish_meal', 'mariculture:fish_meal', 'mariculture:fish_meal'
  ]).id('carbonbound:integration/fish_yield_fertilizer')
}
