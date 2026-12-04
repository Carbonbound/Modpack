// priority: 730

ServerEvents.recipes(event => {
  if (!Platform.isLoaded('polyphase')) return

  const add = (path, recipe) => event.custom(recipe).id('carbonbound:bioindustry/' + path)

  if (Platform.isLoaded('spelunkery')) {
    // Native grindstone polishing yields 1-3 salt.
    add('rock_salt_mortar', {
      type: 'polyphase:mortar_grinding',
      work_ticks: 160,
      item_inputs: [{item: 'spelunkery:rock_salt', count: 1}],
      item_outputs: [{id: 'polyphase:sodium_chloride_dust', count: 2}]
    })
    add('rock_salt_crushing', {
      type: 'polyphase:crushing',
      ingredient: {item: 'spelunkery:rock_salt'},
      result: {id: 'polyphase:sodium_chloride_dust', count: 3},
      duration: 100,
      energy_per_tick: 16
    })
  }

  if (Platform.isLoaded('hybrid_aquatic')) {
    // Native pool brine has no specified concentration; convert one gameplay batch.
    add('pool_brine_filtration', {
      type: 'polyphase:filtering',
      item_inputs: [],
      item_outputs: [],
      fluid_inputs: [{fluid: 'hybrid_aquatic:brine', amount: 1000}],
      fluid_outputs: [{id: 'polyphase:brine', amount: 1000}],
      duration: 100,
      energy_per_tick: 16,
      advanced: {
        item_catalysts: [{
          ingredient: {item: 'polyphase:activated_carbon_filter', count: 1},
          scope: 'shared',
          damage_per_operation: 1
        }]
      }
    })
  }

  if (Platform.isLoaded('supplementaries')) {
    add('ash_soap', {
      'neoforge:conditions': [{type: 'supplementaries:flag', flag: 'soap'}],
      type: 'polyphase:reacting',
      item_inputs: [{tag: 'c:ash', count: 4}],
      item_outputs: [{id: 'supplementaries:soap', count: 8}],
      fluid_inputs: [
        {tag: 'c:plant_oil', amount: 500},
        {fluid: 'minecraft:water', amount: 500}
      ],
      fluid_outputs: [],
      duration: 200,
      energy_per_tick: 24,
      conditions: {minimum_voltage: 32, temperature_kelvin: 350}
    })
    add('alkali_soap', {
      'neoforge:conditions': [{type: 'supplementaries:flag', flag: 'soap'}],
      type: 'polyphase:reacting',
      item_inputs: [],
      item_outputs: [{id: 'supplementaries:soap', count: 12}],
      fluid_inputs: [
        {tag: 'c:plant_oil', amount: 500},
        {tag: 'c:caustic_soda_solution', amount: 250}
      ],
      fluid_outputs: [{id: 'polyphase:glycerol', amount: 125}],
      duration: 160,
      energy_per_tick: 64,
      conditions: {minimum_voltage: 128, temperature_kelvin: 350}
    })
  }

  if (Platform.isLoaded('mushroomquest')) {
    // Tree resin is a composite binder; do not add it to rubber tags.
    add('resin_composite', {
      type: 'polyphase:laminating',
      item_inputs: [
        {item: 'polyphase:fibre_mat', count: 2},
        {item: 'polyphase:polyethylene_sheet', count: 1},
        {item: 'mushroomquest:tree_resin', count: 2}
      ],
      item_outputs: [{id: 'polyphase:composite_panel', count: 2}],
      fluid_inputs: [],
      fluid_outputs: [],
      duration: 160,
      energy_per_tick: 256,
      conditions: {minimum_voltage: 512, temperature_kelvin: 450, pressure_kpa: 2000}
    })
  }

  if (Platform.isLoaded('productivefarming')) {
    // Native controllers consume 100 mB per fertilization.
    add('hydrolysate_nutrient_water', {
      type: 'polyphase:mixing',
      item_inputs: [{item: 'minecraft:bone_meal', count: 2}],
      item_outputs: [],
      fluid_inputs: [
        {tag: 'c:protein_hydrolysate', amount: 250},
        {fluid: 'minecraft:water', amount: 1750}
      ],
      fluid_outputs: [{id: 'productivefarming:nutrient_water', amount: 2000}],
      duration: 100,
      energy_per_tick: 64,
      conditions: {minimum_voltage: 128, temperature_kelvin: 300}
    })
  }
})
