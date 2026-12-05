// priority: 790

ServerEvents.recipes(event => {
  const dirt = {tag: 'botanypots:soil/dirt'}

  function tree(mod, input, log, leaves, fruit, growTime, soil = dirt, sticks = true, block = input) {
    const seed = mod + ':' + input
    const drops = [
      {result: {id: log, count: 2}},
      {result: {id: leaves, count: 1}},
      {chance: 0.1, result: {id: seed, count: 1}}
    ]
    if (sticks) drops.push({chance: 0.25, result: {id: 'minecraft:stick', count: 1}})
    if (fruit) drops.push({chance: 0.5, result: {id: fruit, count: 1}})

    event.custom({
      type: 'botanypots:block_derived_crop',
      block: mod + ':' + block,
      input: {item: seed},
      soil: soil,
      grow_time: growTime,
      drops: {type: 'botanypots:items', items: drops}
    }).id('carbonbound:forestry/pots/' + mod + '/' + input)
  }

  ;[
    ['oak', 2400, 'minecraft:apple'], ['spruce', 2600], ['birch', 2400],
    ['jungle', 3000], ['acacia', 2600], ['dark_oak', 3200, 'minecraft:apple'],
    ['cherry', 2800]
  ].forEach(([name, time, fruit]) => {
    tree('minecraft', name + '_sapling', 'minecraft:' + name + '_log',
      'minecraft:' + name + '_leaves', fruit, time)
  })
  tree('minecraft', 'mangrove_propagule', 'minecraft:mangrove_log', 'minecraft:mangrove_leaves', null, 3000)
  ;['azalea', 'flowering_azalea'].forEach(name => {
    event.remove({id: 'botanypots:minecraft/crop/' + name})
    tree('minecraft', name, 'ecologics:' + name + '_log', 'minecraft:' + name + '_leaves', null, 2600)
  })
  ;['crimson', 'warped'].forEach(name => {
    event.remove({id: 'botanypots:minecraft/crop/' + name + '_fungus'})
    tree('minecraft', name + '_fungus', 'minecraft:' + name + '_stem',
      name === 'crimson' ? 'minecraft:nether_wart_block' : 'minecraft:warped_wart_block', null, 3000, {item: 'minecraft:' + name + '_nylium'}, false)
  })

  tree('regions_unexplored', 'cobalt_sapling', 'regions_unexplored:cobalt_log',
    'regions_unexplored:cobalt_webbing', null, 3000, {item: 'regions_unexplored:cobalt_nylium'})
  tree('regions_unexplored', 'joshua_sapling', 'regions_unexplored:joshua_log',
    'regions_unexplored:joshua_leaves', null, 2800, {tag: 'botanypots:soil/sand'})

  // Some saplings share a trunk family but have distinct foliage.
  ;[
    ['alpha'], ['apple_oak', 'minecraft:oak_log', null, 'minecraft:apple'], ['ashen'],
    ['bamboo'], ['baobab'], ['blackwood'], ['blue_magnolia', 'magnolia_log'],
    ['brimwood'], ['cypress'], ['dead'],
    ['dead_pine', 'pine_log'], ['eucalyptus'], ['flowering', 'minecraft:oak_log'],
    ['golden_larch', 'larch_log'], ['kapok'], ['larch'],
    ['lavender_wisteria', 'wisteria_log'], ['magnolia'], ['maple', null, null, 'minecraft:apple'],
    ['orange_maple', 'maple_log', null, 'minecraft:apple'], ['palm'], ['pine'],
    ['pink_magnolia', 'magnolia_log'], ['red_maple', 'maple_log', null, 'minecraft:apple'],
    ['redwood'], ['salmon_wisteria', 'wisteria_log'], ['silver_birch'], ['sky_wisteria', 'wisteria_log'],
    ['small_oak', null, 'minecraft:oak_leaves'], ['socotra'], ['white_magnolia', 'magnolia_log'], ['willow']
  ].forEach(([name, log, leaves, fruit]) => {
    const ns = 'regions_unexplored:'
    const trunk = log && log.indexOf(':') >= 0 ? log : ns + (log || name + '_log')
    tree('regions_unexplored', name + '_sapling', trunk,
      leaves && leaves.indexOf(':') >= 0 ? leaves : ns + (leaves || name + '_leaves'),
      fruit, name === 'redwood' ? 3600 : 2800)
  })

  ;['blue', 'pink', 'purple', 'white'].forEach(color => {
    const name = color + '_wisteria'
    tree('environmental', name + '_sapling', 'environmental:wisteria_log',
      'environmental:' + name + '_leaves', null, 2800)
  })
  ;['plum', 'cheerful_plum', 'moody_plum'].forEach(name => {
    tree('environmental', name + '_sapling', 'environmental:plum_log',
      'environmental:' + name + '_leaves', 'environmental:plum', 3200)
  })
  ;[
    ['environmental', 'pine_sapling', 'pine_log', 'pine_leaves', 3000],
    ['environmental', 'willow_sapling', 'willow_log', 'willow_leaves', 2800],
    ['upgrade_aquatic', 'river_sapling', 'river_log', 'river_leaves', 2600],
    ['naturesaura', 'ancient_sapling', 'ancient_log', 'ancient_leaves', 3200],
    ['meadow', 'pine_sapling', 'pine_log', 'pine_leaves', 2800],
    ['meadow', 'yellow_pine_sapling', 'pine_log', 'yellow_pine_leaves', 2800],
    ['meadow', 'alpine_birch_sapling', 'alpine_birch_log', 'alpine_birch_leaves', 2800],
    ['ecologics', 'maple_sapling', 'maple_log', 'green_maple_leaves', 2800],
    ['ecologics', 'coconut_seedling', 'coconut_log', 'coconut_leaves', 3200, 'coconut'],
    ['ecologics', 'walnut_sapling', 'walnut_log', 'walnut_leaves', 3200, 'walnut'],
    ['crabbersdelight', 'palm_sapling', 'palm_log', 'palm_leaves', 3200, 'coconut'],
    ['culturaldelights', 'avocado_sapling', 'avocado_log', 'avocado_leaves', 3200, 'avocado'],
    ['culturaldelights', 'lemon_sapling', 'lemon_log', 'lemon_leaves', 3200, 'lemon']
  ].forEach(([mod, input, log, leaves, time, fruit]) => {
    tree(mod, input, mod + ':' + log, mod + ':' + leaves, fruit ? mod + ':' + fruit : null, time)
  })
  tree('silkworm', 'mulberry_sapling', 'silkworm:mulberry_log', 'silkworm:mulberry_leaves',
    null, 3000, dirt, true, 'mulberry_sapling_block')
})
