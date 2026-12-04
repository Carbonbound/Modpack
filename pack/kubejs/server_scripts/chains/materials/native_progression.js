// priority: 760

// Remove ore duplication only; retain mincer food, wood and recycling recipes.
ServerEvents.recipes(event => {
  const oreRecipes = [
    "farm_and_charm:mincer/emerald_from_deepslate_emerald_ore",
    "farm_and_charm:mincer/emerald_from_emerald_ore",
    "farm_and_charm:mincer/lapis_from_deepslate_lapis_ore",
    "farm_and_charm:mincer/lapis_from_lapis_ore",
    "farm_and_charm:mincer/raw_copper_from_copper_ore",
    "farm_and_charm:mincer/raw_copper_from_deepslate_copper_ore",
    "farm_and_charm:mincer/raw_gold_from_deepslate_gold_ore",
    "farm_and_charm:mincer/raw_gold_from_gold_ore",
    "farm_and_charm:mincer/raw_iron_from_deepslate_iron_ore",
    "farm_and_charm:mincer/raw_iron_from_iron_ore",
    "farm_and_charm:mincer/redstone_dust_from_deepslate_redstone_ore",
    "farm_and_charm:mincer/redstone_dust_from_redstone_ore"
  ]
  oreRecipes.forEach(id => event.remove({id: id}))
  // Silk yarn must come from silk production.
  event.remove({id: 'silkworm:crafting/silk_yarn_from_string'})
  // The alternate manual centrifuge must obey the same material gate.
  event.remove({id: 'productivebees:centrifuge_cauldron'})
})
