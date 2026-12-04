// priority: 790

// A small fixed-output crop whitelist; breeding and genetics stay in real fields.
ServerEvents.recipes(event => {
  event.forEachRecipe({}, recipe => {
    const type = recipe.json.get('type').getAsString()
    if (type.startsWith('botanypots:') && type.includes('crop')) recipe.remove()
  })
  ;['dandelion', 'poppy', 'cornflower', 'oxeye_daisy'].forEach(flower => {
    event.custom({type: 'botanypots:block_derived_crop', block: 'minecraft:' + flower})
      .id('conservatory:botany_pots/' + flower)
  })
  const crops = [["minecraft:wheat","minecraft:wheat_seeds","minecraft:wheat"],["minecraft:carrots","minecraft:carrot","minecraft:carrot"],["minecraft:potatoes","minecraft:potato","minecraft:potato"],["minecraft:beetroots","minecraft:beetroot_seeds","minecraft:beetroot"],["productivefarming:cotton","productivefarming:cotton_seeds","productivefarming:cotton"],["productivefarming:flax","productivefarming:flax_seeds","productivefarming:flax"],["productivefarming:sugar_beet","productivefarming:sugar_beet_seeds","productivefarming:sugar_beet"],["productivefarming:roma_tomato","productivefarming:roma_tomato","productivefarming:roma_tomato"],["productivefarming:yellow_dent_corn","productivefarming:yellow_dent_corn","productivefarming:yellow_dent_corn"],["productivefarming:barley","productivefarming:barley_seeds","productivefarming:barley"],["productivefarming:peanuts","productivefarming:peanuts","productivefarming:peanuts"],["productivefarming:arrowroot","productivefarming:arrowroot","productivefarming:arrowroot"]]
  crops.forEach(([block, input, output]) => {
    event.custom({type: 'botanypots:block_derived_crop', block: block, input: {item: input},
      grow_time: 3600, yield_scale: 0, drops: {type: 'botanypots:items', items: {result: {id: output, count: 1}}}
    }).id('carbonbound:agriculture/pots/' + block.replace(':', '/'))
  })
})
