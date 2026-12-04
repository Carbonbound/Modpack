// priority: 745

// Basic seeds stay available; named mutation varieties come from breeding.
ServerEvents.recipes(event => {
  const cultivars = ["beefsteak_tomato","black_aztec_corn","black_beauty_tomato","black_bell_pepper","blue_beauty_tomato","blue_jade_corn","chocolate_pear_tomato","concord_grape","cotton_candy_grape","golden_raspberry","miracle_berry","orange_bell_pepper","purple_bell_pepper","rainbow_corn","sugar_pearl_corn","sungold_tomato","white_bell_pepper","white_wonder_tomato","yellow_pear_tomato","concord_grape_seeds","cotton_candy_grape_seeds"]
  cultivars.forEach(name => event.remove({type: 'farmingforblockheads:market', output: 'productivefarming:' + name}))
})
