// priority: 900

// The nursery chain calls this function; the complete profile replaces only this policy.
global.carbonbound.recipes.nurseryFertilizers = event => {
  // Keep the generated fertilizer recipes; remove only market sales.
  ;['red', 'green', 'yellow'].forEach(color => {
    event.remove({type: 'farmingforblockheads:market', output: 'farmingforblockheads:' + color + '_fertilizer'})
  })
  event.remove({type: 'farmingforblockheads:market', output: 'farmersdelight:rich_soil'})
  event.remove({type: 'farmingforblockheads:market', output: 'farmersdelight:organic_compost'})
}
