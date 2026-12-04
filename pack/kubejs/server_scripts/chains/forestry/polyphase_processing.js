// priority: 710

ServerEvents.recipes(event => {
  if (!Platform.isLoaded('polyphase') || !Platform.isLoaded('productivetrees')) return
  const add = (path, recipe) => event.custom(recipe).id('carbonbound:forestry/' + path)

  if (Platform.isLoaded('treetap')) {
    event.remove({output: 'treetap:tap'})
    add('copper_tap', {
      type: 'polyphase:tool_crafting',
      ingredients: [
        {item: 'polyphase:copper_plate'}, {item: 'polyphase:copper_plate'},
        {item: 'polyphase:iron_rod'}, {tag: 'polyphase:tools/file'}
      ],
      result: {id: 'treetap:tap', count: 1},
      tool_damage: 2, minimum_grade: 2
    })
  }

  event.remove({output: 'productivetrees:sawmill'})
  add('sawmill', {
    type: 'polyphase:tool_crafting',
    ingredients: [
      {tag: 'minecraft:planks'}, {tag: 'minecraft:planks'},
      {tag: 'minecraft:planks'}, {tag: 'minecraft:planks'},
      {item: 'polyphase:iron_plate'}, {item: 'polyphase:iron_plate'},
      {item: 'polyphase:iron_gear'}, {tag: 'polyphase:tools/saw'}
    ],
    result: {id: 'productivetrees:sawmill', count: 1},
    tool_damage: 4, minimum_grade: 2
  })

  add('foundry_rubber_curing', {
    type: 'polyphase:foundry',
    item_inputs: [{item: 'productivetrees:rubber', count: 2}],
    item_outputs: [{id: 'productivetrees:cured_rubber', count: 2}],
    fluid_inputs: [], fluid_outputs: [],
    duration: 400, energy_per_tick: 0,
    conditions: {temperature_kelvin: 400}
  })
  add('dryer_rubber_curing', {
    type: 'polyphase:drying',
    item_inputs: [{item: 'productivetrees:rubber', count: 4}],
    item_outputs: [{id: 'productivetrees:cured_rubber', count: 4}],
    fluid_inputs: [], fluid_outputs: [],
    duration: 200, energy_per_tick: 16,
    conditions: {minimum_voltage: 32, temperature_kelvin: 400}
  })

  // Sap fluid uses container capabilities, leaving the emptied bucket/canister reusable.
  add('foundry_maple_syrup', {
    type: 'polyphase:foundry',
    item_inputs: [{item: 'minecraft:glass_bottle', count: 1}],
    item_outputs: [{id: 'productivetrees:maple_syrup', count: 1}],
    fluid_inputs: [{fluid: 'productivetrees:maple_sap', amount: 1000}],
    fluid_outputs: [], duration: 400, energy_per_tick: 0,
    conditions: {temperature_kelvin: 373}
  })
  add('dryer_maple_syrup', {
    type: 'polyphase:drying',
    item_inputs: [{item: 'minecraft:glass_bottle', count: 1}],
    item_outputs: [{id: 'productivetrees:maple_syrup', count: 1}],
    fluid_inputs: [{fluid: 'productivetrees:maple_sap', amount: 1000}],
    fluid_outputs: [], duration: 200, energy_per_tick: 16,
    conditions: {minimum_voltage: 32, temperature_kelvin: 373}
  })

  // Retain the native two-mat conveyor recipe as an independent route.
  add('rubber_conveyor', {
    type: 'polyphase:assembling',
    item_inputs: [
      {item: 'polyphase:drive_assembly', count: 1},
      {item: 'polyphase:fibre_mat', count: 1},
      {tag: 'c:rubbers/natural', count: 1},
      {item: 'polyphase:iron_rod', count: 2}
    ],
    item_outputs: [{id: 'polyphase:conveyor', count: 1}],
    duration: 80, energy_per_tick: 24,
    conditions: {minimum_voltage: 32}
  })
})
