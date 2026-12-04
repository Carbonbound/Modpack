// priority: 800

// Mycoleather is an explicit alternative here, never a global leather-tag substitution.
ServerEvents.recipes(event => {
  event.custom({
    'neoforge:conditions': [{type: 'toolbelt:enable_normal_crafting'}],
    type: 'minecraft:crafting_shaped',
    category: 'equipment',
    pattern: ['SLS', 'L L', 'LIL'],
    key: {
      S: {item: 'minecraft:string'},
      L: {item: 'spore_and_stem:mycoleather'},
      I: {item: 'minecraft:iron_ingot'}
    },
    result: {id: 'toolbelt:belt', count: 1}
  }).id('carbonbound:biology/mycoleather_tool_belt')

  event.custom({
    'neoforge:conditions': [{type: 'toolbelt:enable_normal_crafting'}],
    type: 'minecraft:crafting_shaped',
    category: 'equipment',
    pattern: ['SGS', 'L L', 'SLS'],
    key: {
      S: {item: 'minecraft:string'},
      L: {item: 'spore_and_stem:mycoleather'},
      G: {item: 'minecraft:gold_ingot'}
    },
    result: {id: 'toolbelt:pouch', count: 1}
  }).id('carbonbound:biology/mycoleather_tool_pouch')
})
