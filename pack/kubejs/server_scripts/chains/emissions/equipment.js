// priority: 720

ServerEvents.recipes(event => {
  if (!Platform.isLoaded('polyphase')) return

  if (Platform.isLoaded('adpother')) {
    // The filter frame must remain craftable before electricity.
    event.remove({id: 'adpother:iron_filter_frame'})
    event.shaped('adpother:iron_filter_frame', ['RPR', 'G G', 'RPR'], {
      R: '#c:rods/iron', P: '#c:plates/iron', G: '#c:glass_panes'
    }).id('carbonbound:emissions/iron_filter_frame')

    event.remove({id: 'adpother:aerometer'})
    event.shaped('adpother:aerometer', [' G ', 'PCP', ' W '], {
      G: '#c:glass_panes', P: '#c:plates/copper',
      C: 'polyphase:control_board', W: 'polyphase:copper_wire'
    }).id('carbonbound:emissions/aerometer')
  }

  if (Platform.isLoaded('adchimneys')) {
    for (const material of ['stone', 'metal']) {
      event.remove({id: 'adchimneys:' + material + '_pump'})
      event.shaped('adchimneys:' + material + '_pump', [' V ', 'PMP', ' C '], {
        V: 'adchimneys:' + material + '_vent',
        P: '#c:plates/iron', M: 'polyphase:electric_motor',
        C: 'polyphase:valve_assembly'
      }).id('carbonbound:emissions/' + material + '_pump')
    }
  }
})
