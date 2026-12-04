// Prevent only Macaw's incompatible grass-topped models from being converted.
// Diagonal Blocks' public API runs before block registration; the datapack tag
// also keeps existing vanilla Macaw items on their original blocks after reload.
const ConservatoryDiagonalTypes = Java.loadClass('fuzs.diagonalblocks.api.v2.DiagonalBlockTypes')
const ConservatoryResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');

[
  "mcwfences:andesite_grass_topped_wall",
  "mcwfences:blackstone_grass_topped_wall",
  "mcwfences:deepslate_brick_grass_topped_wall",
  "mcwfences:deepslate_grass_topped_wall",
  "mcwfences:diorite_grass_topped_wall",
  "mcwfences:end_brick_grass_topped_wall",
  "mcwfences:granite_grass_topped_wall",
  "mcwfences:mud_brick_grass_topped_wall",
  "mcwfences:nether_brick_grass_topped_wall",
  "mcwfences:prismarine_grass_topped_wall",
  "mcwfences:quartz_grass_topped_wall",
  "mcwfences:red_sandstone_grass_topped_wall",
  "mcwfences:sandstone_grass_topped_wall",
  "mcwfences:stone_grass_topped_wall"
].forEach(id => {
  ConservatoryDiagonalTypes.FENCE.disableBlockFactory(ConservatoryResourceLocation.parse(id))
})
