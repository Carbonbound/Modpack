// priority: 780

ServerEvents.recipes(event => {
  event.remove({type: 'farmersdelight:cutting', input: 'minecraft:wheat'})
  event.custom({type: 'farmersdelight:cutting',
    ingredients: [{item: 'minecraft:wheat'}], tool: {tag: 'c:tools/knife'},
    result: [{item: {id: 'farmersdelight:straw', count: 2}},
      {item: {id: 'minecraft:wheat_seeds', count: 1}}]
  }).id('conservatory:fieldwork/thresh_wheat')
  event.custom({type: 'farmersdelight:cutting',
    ingredients: [{item: 'minecraft:dried_kelp'}], tool: {tag: 'c:tools/knife'},
    result: [{item: {id: 'farmersdelight:straw', count: 1}}]
  }).id('conservatory:fieldwork/kelp_fibre')
  event.shapeless('farmersdelight:organic_compost', [
    'minecraft:dirt', 'farmersdelight:straw', 'farmersdelight:straw',
    'farmersdelight:tree_bark', 'farmersdelight:tree_bark', '#c:crops', '#c:crops'
  ]).id('conservatory:fieldwork/plant_compost')
  event.custom({type: 'farmersdelight:cooking', cookingtime: 200, experience: 0.35,
    ingredients: [{item: 'minecraft:brown_mushroom'}, {item: 'minecraft:brown_mushroom'}, {tag: 'c:crops'}],
    container: {id: 'minecraft:bowl', count: 1},
    result: {id: 'minecraft:mushroom_stew', count: 1}
  }).id('conservatory:fieldwork/field_stew')
})
