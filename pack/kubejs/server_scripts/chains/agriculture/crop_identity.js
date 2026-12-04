// priority: 750

// Food tags stay broad; seeds and storage recipes must keep species identity.
ServerEvents.recipes(event => {
  event.replaceInput({id: 'croptopia:corn_seed'}, '#c:corn', 'croptopia:corn')
  event.replaceInput({id: 'culturaldelights:corn_kernels'}, '#c:crops/corn', 'culturaldelights:corn_cob')
  event.replaceInput({id: 'culturaldelights:corn_cob_crate'}, '#c:crops/corn', 'culturaldelights:corn_cob')
  // Replace only the input to preserve the native cutting recipe and its chance fields.
  event.replaceInput({id: 'culturaldelights:cutting/corn_kernels'}, '#c:crops/corn', 'culturaldelights:corn_cob')
})
