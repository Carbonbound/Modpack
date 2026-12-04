// priority: 770

// Curing here is the native-profile fallback; Polyphase supplies separate processing recipes.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('productivetrees')) return

  if (!Platform.isLoaded('polyphase')) {
    event.custom({
      type: 'minecraft:campfire_cooking', category: 'misc',
      ingredient: {item: 'productivetrees:rubber'},
      result: {id: 'productivetrees:cured_rubber', count: 1},
      experience: 0, cookingtime: 600
    }).id('carbonbound:forestry/campfire_rubber_curing')
  }

  if (Platform.isLoaded('farmersdelight')) {
    // The pot ejects the sap ingredient's empty bucket. Its serving slot consumes
    // the bottle that is returned when the native syrup item is later used.
    event.custom({
      type: 'farmersdelight:cooking', cookingtime: 600, experience: 0.15,
      ingredients: [{item: 'productivetrees:maple_sap_bucket'}],
      container: {id: 'minecraft:glass_bottle', count: 1},
      result: {id: 'productivetrees:maple_syrup', count: 1}
    }).id('carbonbound:forestry/maple_syrup_pot')
  }

  if (Platform.isLoaded('treetap')) {
    event.remove({id: 'productivetrees:rubber'})
    // Tree Tap checks a log cluster, including player-placed logs; it does not require leaves.
    event.custom({
      type: 'treetap:tap_extract',
      log: {item: 'productivetrees:rubber_tree_log'},
      processing_time: 1200, required_block_count: 5,
      result: {id: 'productivetrees:rubber', count: 1},
      fluid_color: '#cdd8df'
    }).id('carbonbound:forestry/rubber_tapping')
  }
})
