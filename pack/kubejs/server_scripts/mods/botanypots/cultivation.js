// priority: 790

// Cultivation policy: decorative vanilla flowers only.
ServerEvents.recipes(event => {
  event.forEachRecipe({}, recipe => {
    const type = recipe.json.get('type').getAsString()
    if (type.startsWith('botanypots:') && type.includes('crop')) recipe.remove()
  })
  ;['dandelion', 'poppy', 'cornflower', 'oxeye_daisy'].forEach(flower => {
    event.custom({type: 'botanypots:block_derived_crop', block: 'minecraft:' + flower})
      .id('conservatory:botany_pots/' + flower)
  })
})
