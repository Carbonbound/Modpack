// priority: 790

ServerEvents.recipes(event => {
  const remove = id => event.remove({id: id})
  const vanilla = 'botanypots:minecraft/crop/'
  const productive = 'productivefarming:botanypots/'
  const dirt = 'botanypots:soil/dirt'
  const water = 'botanypots:soil/water'
  const mushrooms = 'carbonbound:botany_pots/mushroom_soils'

  // Keep the block-derived defaults when native loot already gives the mature harvest.
  function crop(id, block, seed, growTime, soil, drops) {
    const recipe = {
      type: 'botanypots:block_derived_crop',
      block: block,
      input: {item: seed},
      soil: {tag: soil},
      grow_time: growTime
    }
    if (drops.length > 0) {
      recipe.drops = {
        type: 'botanypots:items',
        items: drops.map(([item, count]) => ({result: {id: item, count: count}}))
      }
    }
    event.custom(recipe).id(id)
  }

  ;['dandelion', 'poppy', 'cornflower', 'oxeye_daisy'].forEach(flower => {
    remove(vanilla + flower)
    crop('conservatory:botany_pots/' + flower, 'minecraft:' + flower,
      'minecraft:' + flower, 1200, dirt, [])
  })
  ;[
    ['wheat', 'wheat_seeds'], ['carrots', 'carrot'], ['potatoes', 'potato'],
    ['beetroots', 'beetroot_seeds']
  ].forEach(([block, seed]) => {
    remove(vanilla + block)
    crop('carbonbound:agriculture/pots/minecraft/' + block, 'minecraft:' + block,
      'minecraft:' + seed, 1200, dirt, [])
  })

  // Keep the existing recipe IDs for these eight crops. Harvest baseline produce;
  // the planted stack stays in the pot with its original components.
  ;[
    ['cotton', 'cotton_seeds', 1400], ['flax', 'flax_seeds', 1400],
    ['sugar_beet', 'sugar_beet_seeds', 1600], ['roma_tomato', 'roma_tomato', 1800],
    ['yellow_dent_corn', 'yellow_dent_corn', 1800], ['barley', 'barley_seeds', 1200],
    ['peanuts', 'peanuts', 1600], ['arrowroot', 'arrowroot', 1800]
  ].forEach(([block, seed, growTime]) => {
    remove(productive + block)
    crop('carbonbound:agriculture/pots/productivefarming/' + block, 'productivefarming:' + block,
      'productivefarming:' + seed, growTime, dirt, [['productivefarming:' + block, 1]])
  })

  // These recipes bypass native colony or substrate cultivation.
  ;[
    'black_truffle', 'chanterelle', 'laetiporus', 'lions_mane', 'morel',
    'oyster_mushroom', 'porcini', 'portobello', 'shiitake'
  ].forEach(name => remove(productive + name))
  remove('botanypots:farmersdelight/crop/brown_mushroom_colony')
  remove('botanypots:farmersdelight/crop/red_mushroom_colony')

  // Sculk bloom loot yields other sculk blocks from a single starting block.
  ;['sculk', 'sculk_catalyst', 'sculk_sensor', 'sculk_shrieker', 'sculk_vein']
    .forEach(name => remove(vanilla + name))

  // The rice base loot returns planting rice. The panicle is the actual harvest.
  const rice = 'botanypots:farmersdelight/crop/rice'
  remove(rice)
  crop(rice, 'farmersdelight:rice_panicles', 'farmersdelight:rice', 1600, water,
    [['farmersdelight:rice_panicle', 1]])

  function crops(mod, soil, entries) {
    entries.forEach(([block, seed, growTime, output, count = 1]) => {
      crop('carbonbound:agriculture/pots/' + mod + '/' + block, mod + ':' + block,
        mod + ':' + seed, growTime, soil, output ? [[mod + ':' + output, count]] : [])
    })
  }

  // Seed IDs follow Croptopia's crop registrations, including vanilla_seeds.
  const croptopiaFieldCrops = [
    'artichoke', 'asparagus', 'barley', 'basil', 'bellpepper', 'blackbean',
    'blackberry', 'blueberry', 'broccoli', 'cabbage', 'cauliflower', 'celery',
    'chile_pepper', 'coffee', 'cranberry', 'cucumber', 'currant', 'eggplant',
    'elderberry', 'garlic', 'ginger', 'grape', 'greenbean', 'greenonion', 'hops',
    'kale', 'kiwi', 'leek', 'lettuce', 'mustard', 'oat', 'olive', 'onion',
    'peanut', 'pepper', 'radish', 'raspberry', 'rhubarb', 'rutabaga', 'soybean',
    'spinach', 'strawberry', 'tea', 'tomatillo', 'tomato', 'turmeric', 'turnip',
    'yam', 'zucchini', 'sweetpotato'
  ]
  crops('croptopia', dirt, croptopiaFieldCrops.map(name => [name + '_crop', name + '_seed', 1200]))
  crops('croptopia', dirt, [
    ['cantaloupe_crop', 'cantaloupe_seed', 1800], ['corn_crop', 'corn_seed', 1800],
    ['honeydew_crop', 'honeydew_seed', 1800], ['pineapple_crop', 'pineapple_seed', 1800],
    ['squash_crop', 'squash_seed', 1800], ['vanilla_crop', 'vanilla_seeds', 1800]
  ])
  crops('croptopia', 'botanypots:soil/sand', [['saguaro_crop', 'saguaro_seed', 1600]])
  crops('croptopia', water, [['rice_crop', 'rice_seed', 1400]])

  crops('farm_and_charm', dirt, [
    ['barley_crop', 'barley_seeds', 1200], ['oat_crop', 'oat_seeds', 1200],
    ['lettuce_crop', 'lettuce_seeds', 1200, 'lettuce'], ['onion_crop', 'onion', 1200, 'onion'],
    ['strawberry_crop', 'strawberry_seeds', 1400], ['corn_crop', 'kernels', 1800, 'corn'],
    ['tomato_crop', 'tomato_seeds', 1800, 'tomato', 2],
    ['wild_nettle', 'wild_nettle', 1600], ['wild_ribwort', 'wild_ribwort', 1600]
  ])
  crops('farmersrespite', dirt, [
    ['tea_bush', 'tea_seeds', 2000, 'black_tea_leaves'],
    ['coffee_bush', 'coffee_beans', 2000, 'coffee_beans', 2]
  ])
  crops('culturaldelights', dirt, [
    ['corn', 'corn_kernels', 1800, 'corn_cob'], ['cucumbers', 'cucumber_seeds', 1400],
    ['eggplants', 'eggplant_seeds', 1400], ['beans', 'beans', 1400]
  ])
  crops('culturaldelights', 'botanypots:soil/sand', [['agave', 'agave', 1800]])

  // These Mushroom Quest blocks return the collected fungus itself.
  crops('mushroomquest', mushrooms, [
    ['blue_glowshroom', 'blue_glowshroom_item', 2000],
    ['magenta_glowshroom', 'pink_glowshroom_item', 2000],
    ['green_glowshroom', 'green_glowshroom_item', 2000],
    ['common_puffball', 'common_puffball_item', 2000],
    ['bouncystool', 'bouncystool', 2000]
  ])
  crops('hybrid_aquatic', water, [
    ['bull_kelp', 'bull_kelp', 1200], ['floating_sargassum', 'floating_sargassum', 1500, 'floating_sargassum'],
    ['sargassum', 'sargassum', 1400], ['sea_lettuce', 'sea_lettuce', 1400, 'sea_lettuce'],
    ['red_algae', 'red_algae', 1600, 'red_algae'], ['water_lettuce', 'water_lettuce', 1200]
  ])
  crops('spore_and_stem', mushrooms, [
    ['morel', 'morel', 2200], ['chanterelle', 'chanterelle', 2200]
  ])
  crops('environmental', dirt, [
    ...['magenta', 'orange', 'pink', 'purple', 'red', 'yellow']
      .map(color => [color + '_hibiscus', color + '_hibiscus', 1400]),
    ['tasselflower', 'tasselflower', 1400]
  ])
  crops('environmental', water, [
    ['cattail', 'cattail', 1400], ['duckweed', 'duckweed', 1200],
    ['red_lotus_flower', 'red_lotus_flower', 1600], ['white_lotus_flower', 'white_lotus_flower', 1600]
  ])
  crops('upgrade_aquatic', water, [
    ['pickerelweed', 'pickerelweed', 1400], ['flowering_rush', 'flowering_rush', 1400]
  ])
})
