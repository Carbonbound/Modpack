// The lantern writes invisible blocks directly, outside normal player placement checks.
ServerEvents.recipes(event => {
  event.remove({id: 'torchmaster:feral_flare_lantern'})
})
