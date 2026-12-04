// priority: 680

// vanilla_retirement.js changes the glassblower input to a block caster; this pass replaces that caster.
// Native units: 144 mB/ingot, 16/nugget, 1296/block. Fluid identities stay separate.
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('polyphase') || !Platform.isLoaded('mariculture')) return
  const add = (name, recipe) => event.custom(recipe).id('carbonbound:foundry/' + name)
  const melt = (name, input, fluid, amount, kelvin, ticks) => add(name, {
    type:'polyphase:foundry', item_inputs:[input],
    fluid_outputs:[{id:fluid, amount:amount}], duration:ticks, energy_per_tick:0,
    conditions:{temperature_kelvin:kelvin}
  })
  const cast = (name, fluid, amount, output, ticks) => add(name, {
    type:'polyphase:casting', fluid_inputs:[{fluid:fluid, amount:amount}],
    item_outputs:[{id:output, count:1}], duration:ticks, energy_per_tick:0
  })
  ;[['crucible','ceramic_foundry'], ['ingot_caster','casting_basin'],
    ['nugget_caster','casting_basin'], ['block_caster','casting_basin']].forEach(pair => {
    event.replaceInput({}, 'mariculture:' + pair[0], 'polyphase:' + pair[1])
    event.remove({output:'mariculture:' + pair[0]})
    event.shapeless('polyphase:' + pair[1], ['mariculture:' + pair[0]])
      .id('carbonbound:foundry/convert_' + pair[0])
  })
  // Existing native melts and Vats still supply these fluid IDs.
  ;['iron','copper','gold','steel'].forEach(metal => {
    cast('legacy_' + metal, 'mariculture:molten_' + metal,144,'polyphase:' + metal + '_ingot',100)
  })
  ;[['aluminum',933],['magnesium',923],['rutile',1935],['titanium',1935]].forEach(entry => {
    const metal=entry[0], kelvin=entry[1], fluid='mariculture:molten_' + metal
    ;[['ingots',144],['nuggets',16],['storage_blocks',1296]].forEach(form => {
      const input={tag:'c:' + form[0] + '/' + metal, count:1}
      if (kelvin <= 1900) melt(metal + '_' + form[0],input,fluid,form[1],kelvin,300)
      else add(metal + '_' + form[0], {
        type:'polyphase:alloying', item_inputs:[input], fluid_outputs:[{id:fluid,amount:form[1]}],
        duration:240, energy_per_tick:96, conditions:{minimum_voltage:128,temperature_kelvin:kelvin}
      })
    })
    cast(metal + '_ingot',fluid,144,'mariculture:' + metal + '_ingot',120)
  })
  melt('bauxite',{item:'mariculture:bauxite_ore',count:1},'mariculture:molten_aluminum',144,1200,500)
  add('rutile_ore', {
    type:'polyphase:alloying', item_inputs:[{item:'mariculture:rutile_ore',count:1}],
    fluid_outputs:[{id:'mariculture:molten_rutile',amount:288}], duration:320, energy_per_tick:96,
    conditions:{minimum_voltage:128,temperature_kelvin:1935}
  })
  melt('glass',{tag:'minecraft:sand',count:2},'mariculture:molten_glass',2000,1700,500)
  melt('glass_remelt',{item:'minecraft:glass',count:2},'mariculture:molten_glass',2000,1700,300)
  cast('glass_block','mariculture:molten_glass',1000,'minecraft:glass',200)
  melt('limestone',{tag:'mariculture:limestone',count:2},'mariculture:quicklime',1800,1100,400)
  melt('smooth_limestone',{item:'mariculture:smooth_limestone',count:2},'mariculture:quicklime',2000,1100,400)
  melt('chalk',{item:'mariculture:chalk',count:1},'mariculture:quicklime',2500,1100,400)
  melt('molten_salt',{tag:'c:dusts/salt',count:16},'mariculture:molten_salt',320,1100,300)
  add('salt_evaporation', {
    type:'polyphase:foundry', fluid_inputs:[{fluid:'minecraft:water',amount:1000}],
    item_outputs:[{id:'mariculture:salt',count:4}], duration:400, energy_per_tick:0,
    conditions:{temperature_kelvin:373}
  })
  ;[['bait_maggot',2],['bait_grasshopper',2],['bait_worm',3],['fish_meal',12],['bait_bee',3],['bait_ant',1]].forEach(entry => {
    melt('fish_food_' + entry[0],{item:'mariculture:' + entry[0],count:16},'mariculture:fish_food',16*entry[1],423,200)
  })
  melt('fish_food_bread',{item:'minecraft:bread',count:16},'mariculture:fish_food',128,423,200)
  const fish = global.carbonbound.data.maricultureFishOil
  fish.forEach(entry => {
    const recipe={
      'neoforge:conditions':[{type:'neoforge:item_exists',item:entry.item}],
      type:'polyphase:foundry', item_inputs:[{item:entry.item,count:1}],
      fluid_outputs:[{id:'mariculture:fish_oil',amount:entry.oil}],
      duration:200, energy_per_tick:0, conditions:{temperature_kelvin:453}, priority:20
    }
    if (entry.byproduct) {
      recipe['neoforge:conditions'].push({type:'neoforge:item_exists',item:entry.byproduct})
      recipe.advanced={item_chances:[{stack:{id:entry.byproduct,count:1},chance:Math.round(10000/entry.chanceDivisor)}]}
      if (!entry.byproduct.startsWith('minecraft:')) {
        // A missing compat byproduct must not remove the fish's ordinary oil yield.
        add('fish_oil_' + entry.id + '_without_compat_drop', {
          'neoforge:conditions':[
            {type:'neoforge:item_exists',item:entry.item},
            {type:'neoforge:not',value:{type:'neoforge:item_exists',item:entry.byproduct}}
          ],
          type:'polyphase:foundry', item_inputs:[{item:entry.item,count:1}],
          fluid_outputs:[{id:'mariculture:fish_oil',amount:entry.oil}],
          duration:200, energy_per_tick:0, conditions:{temperature_kelvin:453}, priority:20
        })
      }
    }
    add('fish_oil_' + entry.id,recipe)
  })
  // Silvery dust is omitted: its lead/electrum outputs are not installed.
  ;[['aluminum_dust','iron'],['copperous_dust','iron'],['golden_dust','gold'],
    ['ironic_dust','copper'],['leader_dust','copper'],['tinnic_dust','copper']].forEach(entry => {
    add('separate_' + entry[0],{
      type:'polyphase:centrifuging',item_inputs:[{item:'mariculture:' + entry[0],count:2}],
      item_outputs:[{id:'polyphase:' + entry[1] + '_dust',count:1}],
      duration:240,energy_per_tick:24,conditions:{minimum_voltage:32}
    })
  })
})
