// priority: 700

// Mariculture API changes run during script loading, before recipe events.
// Coal tar and wood tar have distinct uses; only this coating process accepts either.
if (Platform.isLoaded('polyphase') && Platform.isLoaded('mariculture')) {
  let coatings = []
  ;[1, 2, 4, 8, 16].forEach(strands => coatings.push({
    type: 'vat_add', id: 'carbonbound:coal_tarred_copper_' + strands + 'x',
    fluid1: {fluid: 'polyphase:coal_tar', amount: 125 * Math.max(1, strands / 4)},
    item: 'polyphase:fibre_copper_' + strands + 'x', count: 1,
    output_item: {item: 'polyphase:tarred_copper_' + strands + 'x', count: 1},
    time: 5
  }))
  Mariculture.add(JSON.stringify({changes: coatings}))
}

// Keep native fluid IDs for existing melts and Vats; only cast outputs are canonicalized.
if (Platform.isLoaded('polyphase') && Platform.isLoaded('mariculture')) {
  let nativeChanges = [
    {type: 'vat_remove', output_item: 'minecraft:clay'},
    {
      type: 'vat_add', id: 'clay',
      fluid1: {fluid: 'minecraft:water', amount: 800},
      item: '#minecraft:sand', count: 1,
      output_item: {item: 'minecraft:clay', count: 1}, time: 10
    }
  ]
  ;['iron', 'copper', 'gold', 'steel'].forEach(metal => {
    ;['mariculture', 'polyphase'].forEach(namespace => {
      ;[['ingot',144], ['nugget',16]].forEach(form => nativeChanges.push({
        type: 'casting_add', caster: form[0], fluid: namespace + ':molten_' + metal,
        result: 'polyphase:' + metal + '_' + form[0], amount: form[1]
      }))
    })
  })
  nativeChanges.push({
    type:'vat_add', id:'carbonbound:golden_silk_from_polyphase_gold',
    fluid1:{fluid:'polyphase:molten_gold',amount:576}, item:'minecraft:string', count:1,
    output_item:{item:'mariculture:golden_silk',count:1}, time:5
  })
  nativeChanges.push({
    type:'vat_add', id:'carbonbound:electrum_from_polyphase_gold',
    fluid1:{fluid:'mariculture:molten_silver',amount:16},
    fluid2:{fluid:'polyphase:molten_gold',amount:16},
    output_fluid:{fluid:'mariculture:molten_electrum',amount:32}, time:1
  })
  // Wood tar requires a Sealed Canister; Ceramic Jars cannot carry it.
  ;[1,2,4,8,16].forEach(strands => nativeChanges.push({
    type:'vat_add', id:'carbonbound:tarred_copper_' + strands + 'x',
    fluid1:{fluid:'polyphase:wood_tar',amount:125*Math.max(1,strands/4)},
    item:'polyphase:fibre_copper_' + strands + 'x', count:1,
    output_item:{item:'polyphase:tarred_copper_' + strands + 'x',count:1}, time:5
  }))
  Mariculture.add(JSON.stringify({changes: nativeChanges}))
}

