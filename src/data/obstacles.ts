export interface Obstacle {
  id: string;
  type: 'box' | 'cylinder' | 'bridge' | 'pit' | 'crumble_tile';
  position: [number, number, number];
  size: [number, number, number]; // width, height, depth (or radius, height, radius for cylinder)
  rotation?: [number, number, number];
  color: string;
  emissive?: string;
  emissiveIntensity?: number;
  solid: boolean; // whether player collides with it
}

export const OBSTACLES: Record<string, Obstacle[]> = {
  // === WING 1: MAIN MUSEUM ===

  // Exits: north, east, south | Spawns: [0,0,9], [-9,0,0], [0,0,-9], center [0,0,0]
  museum_entrance: [
    // Large pillars to navigate around
    { id: 'me_pillar1', type: 'cylinder', position: [-5, 3, -5], size: [0.5, 6, 0.5], color: '#9B59B6', solid: true },
    { id: 'me_pillar2', type: 'cylinder', position: [5, 3, -5], size: [0.5, 6, 0.5], color: '#9B59B6', solid: true },
    { id: 'me_pillar3', type: 'cylinder', position: [-5, 3, 5], size: [0.5, 6, 0.5], color: '#9B59B6', solid: true },
    { id: 'me_pillar4', type: 'cylinder', position: [5, 3, 5], size: [0.5, 6, 0.5], color: '#9B59B6', solid: true },
    { id: 'me_pillar5', type: 'cylinder', position: [0, 3, -4], size: [0.6, 6, 0.6], color: '#8E44AD', solid: true },
    // Rubble piles
    { id: 'me_rubble1', type: 'box', position: [-3, 0.3, 3], size: [1.5, 0.6, 1.2], color: '#6B5344', solid: true },
    { id: 'me_rubble2', type: 'box', position: [3, 0.25, -2], size: [1, 0.5, 1.4], color: '#5A4738', solid: true },
    // Rope barriers
    { id: 'me_rope_post1', type: 'cylinder', position: [-2, 0.5, -8], size: [0.1, 1, 0.1], color: '#D4AF37', solid: true },
    { id: 'me_rope_post2', type: 'cylinder', position: [2, 0.5, -8], size: [0.1, 1, 0.1], color: '#D4AF37', solid: true },
    { id: 'me_rope', type: 'box', position: [0, 0.7, -8], size: [4, 0.05, 0.05], color: '#C0392B', solid: false },
    // Museum banner
    { id: 'me_banner', type: 'box', position: [0, 4, -11.8], size: [6, 1.5, 0.1], color: '#FFD700', emissive: '#FFD700', emissiveIntensity: 0.3, solid: false },
  ],

  // Exits: south, east | Spawns: [0,0,-9], [-9,0,0]
  fossil_hall: [
    // Pit in the floor (visual only - dark area)
    { id: 'fh_pit', type: 'pit', position: [0, -0.5, 0], size: [8, 0.1, 6], color: '#0A0A0A', solid: false },
    // Bridge over the pit
    { id: 'fh_bridge', type: 'bridge', position: [0, 0.05, 0], size: [2, 0.15, 6], color: '#8B7355', solid: false },
    // Display cases creating corridors
    { id: 'fh_case1', type: 'box', position: [-6, 1, -6], size: [1.5, 2, 1.5], color: '#2A4A6E', solid: true },
    { id: 'fh_case2', type: 'box', position: [6, 1, -6], size: [1.5, 2, 1.5], color: '#2A4A6E', solid: true },
    { id: 'fh_case3', type: 'box', position: [-6, 1, 6], size: [1.5, 2, 1.5], color: '#2A4A6E', solid: true },
    { id: 'fh_case4', type: 'box', position: [6, 1, 6], size: [1.5, 2, 1.5], color: '#2A4A6E', solid: true },
    // Long display wall
    { id: 'fh_wall1', type: 'box', position: [-4, 1.5, 0], size: [0.5, 3, 4], color: '#1E3A5F', solid: true },
    { id: 'fh_wall2', type: 'box', position: [4, 1.5, 0], size: [0.5, 3, 4], color: '#1E3A5F', solid: true },
    // Skeleton display on ceiling
    { id: 'fh_skeleton', type: 'box', position: [0, 5, -4], size: [6, 0.1, 0.3], rotation: [0, 0, 0.1], color: '#E8D4BE', solid: false },
  ],

  // Exits: west, north | Spawns: [9,0,0], [0,0,9]
  prehistoric_wing: [
    // Crumble tiles
    { id: 'pw_crumble1', type: 'crumble_tile', position: [-3, 0.05, -3], size: [2, 0.1, 2], color: '#6B5344', solid: false },
    { id: 'pw_crumble2', type: 'crumble_tile', position: [3, 0.05, -5], size: [2, 0.1, 2], color: '#6B5344', solid: false },
    { id: 'pw_crumble3', type: 'crumble_tile', position: [0, 0.05, 3], size: [2, 0.1, 2], color: '#6B5344', solid: false },
    { id: 'pw_crumble4', type: 'crumble_tile', position: [-6, 0.05, 5], size: [2, 0.1, 2], color: '#6B5344', solid: false },
    { id: 'pw_crumble5', type: 'crumble_tile', position: [7, 0.05, 2], size: [2, 0.1, 2], color: '#6B5344', solid: false },
    // Fallen column
    { id: 'pw_column', type: 'cylinder', position: [0, 0.5, -7], size: [0.4, 5, 0.4], rotation: [0, 0, Math.PI / 2], color: '#A89078', solid: true },
    // Vine walls
    { id: 'pw_vine1', type: 'box', position: [-8, 2, 0], size: [0.2, 4, 3], color: '#27AE60', solid: true },
    { id: 'pw_vine2', type: 'box', position: [4, 2, -2], size: [0.2, 4, 2.5], color: '#2ECC71', solid: true },
    // Rock outcrops
    { id: 'pw_rock1', type: 'box', position: [8, 0.6, -8], size: [2, 1.2, 2], color: '#5A4738', solid: true },
    { id: 'pw_rock2', type: 'box', position: [-4, 0.4, 8], size: [1.5, 0.8, 1.5], color: '#4A3728', solid: true },
  ],

  // Exits: south, west | Spawns: [0,0,-9], [9,0,0]
  secret_lab: [
    // Lab bench rows
    { id: 'sl_bench1', type: 'box', position: [-4, 0.6, -4], size: [6, 1.2, 1], color: '#2A4A3A', solid: true },
    { id: 'sl_bench2', type: 'box', position: [4, 0.6, 4], size: [6, 1.2, 1], color: '#2A4A3A', solid: true },
    { id: 'sl_bench3', type: 'box', position: [0, 0.6, 8], size: [4, 1.2, 1], color: '#2A4A3A', solid: true },
    // Glowing containment tubes
    { id: 'sl_tube1', type: 'cylinder', position: [-8, 2, -8], size: [0.5, 4, 0.5], color: '#1A3A2A', emissive: '#00FF88', emissiveIntensity: 0.4, solid: true },
    { id: 'sl_tube2', type: 'cylinder', position: [8, 2, -8], size: [0.5, 4, 0.5], color: '#1A3A2A', emissive: '#00FF88', emissiveIntensity: 0.4, solid: true },
    { id: 'sl_tube3', type: 'cylinder', position: [8, 2, 8], size: [0.5, 4, 0.5], color: '#1A3A2A', emissive: '#00FFAA', emissiveIntensity: 0.4, solid: true },
    // Computer terminals
    { id: 'sl_term1', type: 'box', position: [-8, 1, 0], size: [1, 2, 1.5], color: '#1A3A2A', solid: true },
    { id: 'sl_screen1', type: 'box', position: [-7.4, 1.5, 0], size: [0.05, 1, 1], color: '#00FF88', emissive: '#00FF88', emissiveIntensity: 0.6, solid: false },
    { id: 'sl_term2', type: 'box', position: [0, 1, -10], size: [2, 2, 0.8], color: '#1A3A2A', solid: true },
    { id: 'sl_screen2', type: 'box', position: [0, 1.5, -9.5], size: [1.5, 1, 0.05], color: '#00FF88', emissive: '#00FF88', emissiveIntensity: 0.6, solid: false },
  ],

  // Exits: north, east | Spawns: [0,0,9], [-9,0,0]
  gift_shop: [
    // Shelving units along walls
    { id: 'gs_shelf1', type: 'box', position: [-8, 1.5, -4], size: [1.5, 3, 5], color: '#7B3F8E', solid: true },
    { id: 'gs_shelf2', type: 'box', position: [8, 1.5, 4], size: [1.5, 3, 5], color: '#7B3F8E', solid: true },
    // Display tables
    { id: 'gs_table1', type: 'box', position: [-3, 0.5, -3], size: [2, 1, 1.5], color: '#6A2A6E', solid: true },
    { id: 'gs_table2', type: 'box', position: [3, 0.5, 3], size: [2, 1, 1.5], color: '#6A2A6E', solid: true },
    { id: 'gs_table3', type: 'box', position: [4, 0.5, -5], size: [1.5, 1, 1.5], color: '#6A2A6E', solid: true },
    // Plushie display stand (visual)
    { id: 'gs_stand', type: 'cylinder', position: [0, 0.75, 0], size: [0.8, 1.5, 0.8], color: '#FF69B4', emissive: '#FF69B4', emissiveIntensity: 0.15, solid: true },
    // Cash register counter
    { id: 'gs_counter', type: 'box', position: [-5, 0.6, 5], size: [3, 1.2, 1], color: '#5A2A5E', solid: true },
  ],

  // Exits: west, north, east, south | Spawns: [9,0,0], [0,0,9], [-9,0,0], [0,0,-9]
  grand_gallery: [
    // Grand pillars in corners (away from all spawn axes)
    { id: 'gg_pillar1', type: 'cylinder', position: [-5, 3.5, -5], size: [0.7, 7, 0.7], color: '#3A2A4E', emissive: '#FFD700', emissiveIntensity: 0.15, solid: true },
    { id: 'gg_pillar2', type: 'cylinder', position: [5, 3.5, -5], size: [0.7, 7, 0.7], color: '#3A2A4E', emissive: '#FFD700', emissiveIntensity: 0.15, solid: true },
    { id: 'gg_pillar3', type: 'cylinder', position: [-5, 3.5, 5], size: [0.7, 7, 0.7], color: '#3A2A4E', emissive: '#FFD700', emissiveIntensity: 0.15, solid: true },
    { id: 'gg_pillar4', type: 'cylinder', position: [5, 3.5, 5], size: [0.7, 7, 0.7], color: '#3A2A4E', emissive: '#FFD700', emissiveIntensity: 0.15, solid: true },
    // Central fountain (not blocking spawn - center is not a spawn for this room)
    { id: 'gg_fountain_base', type: 'cylinder', position: [0, 0.3, 0], size: [1.5, 0.6, 1.5], color: '#4A3A5E', solid: true },
    { id: 'gg_fountain_jet', type: 'cylinder', position: [0, 1.5, 0], size: [0.2, 2.5, 0.2], color: '#87CEEB', emissive: '#87CEEB', emissiveIntensity: 0.4, solid: false },
    // Decorative benches between spawn paths
    { id: 'gg_bench1', type: 'box', position: [-5, 0.35, 0], size: [2, 0.7, 0.8], color: '#3A2A4E', solid: true },
    { id: 'gg_bench2', type: 'box', position: [5, 0.35, 0], size: [2, 0.7, 0.8], color: '#3A2A4E', solid: true },
  ],

  // === WING 2: AGE OF DINOSAURS ===

  // Exits: south, north | Spawns: [0,0,-9], [0,0,9]
  triassic_dawn: [
    // Sandy rocks scattered around
    { id: 'td_rock1', type: 'box', position: [-5, 0.5, -4], size: [2, 1, 1.5], color: '#C4A574', solid: true },
    { id: 'td_rock2', type: 'box', position: [6, 0.7, 3], size: [2.5, 1.4, 2], color: '#B89060', solid: true },
    { id: 'td_rock3', type: 'box', position: [-7, 0.4, 5], size: [1.5, 0.8, 1.5], color: '#A88050', solid: true },
    // Dry riverbed (pit visual)
    { id: 'td_riverbed', type: 'pit', position: [0, -0.3, 0], size: [3, 0.1, 10], color: '#8B7355', solid: false },
    // Bridge crossing the riverbed
    { id: 'td_bridge', type: 'bridge', position: [0, 0.05, 0], size: [3.5, 0.15, 2], color: '#A89070', solid: false },
    // Desert pillars (eroded sandstone)
    { id: 'td_pillar1', type: 'cylinder', position: [4, 1.5, -5], size: [0.5, 3, 0.5], color: '#D4A574', solid: true },
    { id: 'td_pillar2', type: 'cylinder', position: [-4, 1, 0], size: [0.6, 2, 0.6], color: '#C49564', solid: true },
  ],

  // Exits: south, north, east | Spawns: [0,0,-9], [0,0,9], [-9,0,0]
  jurassic_jungle: [
    // Tree trunks
    { id: 'jj_tree1', type: 'cylinder', position: [-5, 2, -4], size: [0.6, 4, 0.6], color: '#4A3018', solid: true },
    { id: 'jj_tree2', type: 'cylinder', position: [5, 2.5, 3], size: [0.7, 5, 0.7], color: '#3A2810', solid: true },
    { id: 'jj_tree3', type: 'cylinder', position: [3, 1.5, -5], size: [0.5, 3, 0.5], color: '#4A3018', solid: true },
    // Fern clusters (visual, non-solid)
    { id: 'jj_fern1', type: 'box', position: [-7, 0.5, 2], size: [1.5, 1, 1.5], color: '#27AE60', solid: false },
    { id: 'jj_fern2', type: 'box', position: [6, 0.5, -6], size: [1.5, 1, 1.5], color: '#2ECC71', solid: false },
    // Fallen log
    { id: 'jj_log', type: 'cylinder', position: [0, 0.35, 3], size: [0.35, 6, 0.35], rotation: [0, 0, Math.PI / 2], color: '#5A3818', solid: true },
    // Dense undergrowth wall
    { id: 'jj_undergrowth', type: 'box', position: [-4, 0.75, 7], size: [5, 1.5, 1], color: '#1A5A1A', solid: true },
  ],

  // Exits: south, east | Spawns: [0,0,-9], [-9,0,0]
  cretaceous_coast: [
    // Rock formations
    { id: 'cc_rock1', type: 'box', position: [5, 0.8, -4], size: [2.5, 1.6, 2], color: '#7A6A4A', solid: true },
    { id: 'cc_rock2', type: 'box', position: [-6, 0.5, 4], size: [2, 1, 1.5], color: '#6A5A3A', solid: true },
    { id: 'cc_rock3', type: 'box', position: [7, 0.6, 6], size: [1.5, 1.2, 2], color: '#8A7A5A', solid: true },
    // Tidal pools (pits)
    { id: 'cc_pool1', type: 'pit', position: [-3, -0.3, 2], size: [3, 0.1, 3], color: '#1A5A7A', solid: false },
    { id: 'cc_pool2', type: 'pit', position: [3, -0.3, 5], size: [2.5, 0.1, 2.5], color: '#1A6A8A', solid: false },
    // Sandy mound
    { id: 'cc_mound', type: 'box', position: [0, 0.3, -4], size: [3, 0.6, 2], color: '#D4C4A4', solid: true },
    // Driftwood
    { id: 'cc_driftwood', type: 'cylinder', position: [-5, 0.2, -5], size: [0.2, 4, 0.2], rotation: [0, 0.3, Math.PI / 2], color: '#8A7A6A', solid: false },
  ],

  // Exits: west, south | Spawns: [9,0,0], [0,0,-9]
  raptor_den: [
    // Bone piles
    { id: 'rd_bones1', type: 'box', position: [-4, 0.3, -4], size: [2, 0.6, 2], color: '#E8D4BE', solid: true },
    { id: 'rd_bones2', type: 'box', position: [5, 0.25, 5], size: [1.5, 0.5, 1.5], color: '#D8C4AE', solid: true },
    { id: 'rd_bones3', type: 'box', position: [-6, 0.2, 6], size: [1, 0.4, 1.2], color: '#E8D8C8', solid: false },
    // Cave rocks
    { id: 'rd_rock1', type: 'box', position: [5, 1, -5], size: [2, 2, 2.5], color: '#4A2020', solid: true },
    { id: 'rd_rock2', type: 'box', position: [-7, 0.8, 0], size: [1.5, 1.6, 2], color: '#3A1515', solid: true },
    // Stalactite (visual, hanging)
    { id: 'rd_stalactite1', type: 'cylinder', position: [-3, 5, 3], size: [0.2, 1.5, 0.2], color: '#5A3030', solid: false },
    { id: 'rd_stalactite2', type: 'cylinder', position: [3, 5.2, -3], size: [0.15, 1.2, 0.15], color: '#4A2525', solid: false },
    // Nest (floor circle)
    { id: 'rd_nest', type: 'cylinder', position: [-4, 0.15, 4], size: [1, 0.3, 1], color: '#6A4A2A', solid: false },
  ],

  // Exits: north, west | Spawns: [0,0,9], [9,0,0]
  sauropod_hall: [
    // Massive pedestals for displays
    { id: 'sh_pedestal1', type: 'box', position: [-5, 1, -5], size: [3, 2, 3], color: '#4A4A2A', solid: true },
    { id: 'sh_pedestal2', type: 'box', position: [5, 1, -3], size: [3, 2, 3], color: '#4A4A2A', solid: true },
    { id: 'sh_pedestal3', type: 'box', position: [0, 0.75, 4], size: [2.5, 1.5, 2.5], color: '#3A3A1A', solid: true },
    // Viewing platforms (raised areas)
    { id: 'sh_platform1', type: 'box', position: [-8, 0.25, 3], size: [3, 0.5, 4], color: '#5A5A3A', solid: true },
    // Giant leg bone columns (decorative)
    { id: 'sh_bone1', type: 'cylinder', position: [-3, 2.5, -2], size: [0.4, 5, 0.4], color: '#E8D4BE', solid: true },
    { id: 'sh_bone2', type: 'cylinder', position: [3, 2.5, -7], size: [0.4, 5, 0.4], color: '#D8C4AE', solid: true },
  ],

  // === WING 3: OCEAN & SKY ===

  // Exits: west, north | Spawns: [9,0,0], [0,0,9]
  ancient_ocean: [
    // Coral formations
    { id: 'ao_coral1', type: 'cylinder', position: [-5, 1, -5], size: [0.8, 2, 0.8], color: '#E91E63', emissive: '#E91E63', emissiveIntensity: 0.1, solid: true },
    { id: 'ao_coral2', type: 'cylinder', position: [4, 0.75, -3], size: [0.6, 1.5, 0.6], color: '#FF6B81', emissive: '#FF6B81', emissiveIntensity: 0.1, solid: true },
    { id: 'ao_coral3', type: 'cylinder', position: [-3, 0.5, 4], size: [0.5, 1, 0.5], color: '#1ABC9C', solid: true },
    // Rock arches (two pillars + top)
    { id: 'ao_arch_l', type: 'box', position: [-2, 1.5, 0], size: [0.5, 3, 0.5], color: '#2A4A5A', solid: true },
    { id: 'ao_arch_r', type: 'box', position: [2, 1.5, 0], size: [0.5, 3, 0.5], color: '#2A4A5A', solid: true },
    { id: 'ao_arch_top', type: 'box', position: [0, 3.2, 0], size: [4.5, 0.4, 0.5], color: '#2A4A5A', solid: false },
    // Kelp strands (visual)
    { id: 'ao_kelp1', type: 'cylinder', position: [-7, 2, 2], size: [0.1, 4, 0.1], color: '#27AE60', solid: false },
    { id: 'ao_kelp2', type: 'cylinder', position: [6, 2.5, 5], size: [0.1, 5, 0.1], color: '#2ECC71', solid: false },
  ],

  // Exits: south, east | Spawns: [0,0,-9], [-9,0,0]
  deep_abyss: [
    // Bioluminescent tubes
    { id: 'da_tube1', type: 'cylinder', position: [5, 2, 3], size: [0.3, 4, 0.3], color: '#0A1A3A', emissive: '#00BFFF', emissiveIntensity: 0.6, solid: true },
    { id: 'da_tube2', type: 'cylinder', position: [-5, 1.5, 4], size: [0.25, 3, 0.25], color: '#0A1A3A', emissive: '#7B68EE', emissiveIntensity: 0.6, solid: true },
    { id: 'da_tube3', type: 'cylinder', position: [3, 1, -4], size: [0.2, 2, 0.2], color: '#0A1A3A', emissive: '#00FF88', emissiveIntensity: 0.5, solid: true },
    { id: 'da_tube4', type: 'cylinder', position: [-3, 2.5, 0], size: [0.35, 5, 0.35], color: '#0A1A3A', emissive: '#FF00FF', emissiveIntensity: 0.4, solid: true },
    // Abyssal rocks
    { id: 'da_rock1', type: 'box', position: [7, 0.5, -5], size: [2, 1, 2], color: '#1A1A2A', solid: true },
    { id: 'da_rock2', type: 'box', position: [-7, 0.6, -5], size: [1.5, 1.2, 1.5], color: '#1A1A2A', solid: true },
    // Deep vent (visual)
    { id: 'da_vent', type: 'cylinder', position: [0, 0.1, 5], size: [0.8, 0.2, 0.8], color: '#0A0A0A', emissive: '#FF4500', emissiveIntensity: 0.3, solid: false },
  ],

  // Exits: west, north | Spawns: [9,0,0], [0,0,9]
  coral_caves: [
    // Coral pillars
    { id: 'ccv_pillar1', type: 'cylinder', position: [-5, 2, -5], size: [0.6, 4, 0.6], color: '#E91E63', emissive: '#E91E63', emissiveIntensity: 0.15, solid: true },
    { id: 'ccv_pillar2', type: 'cylinder', position: [4, 1.5, -3], size: [0.5, 3, 0.5], color: '#FF4081', emissive: '#FF4081', emissiveIntensity: 0.1, solid: true },
    { id: 'ccv_pillar3', type: 'cylinder', position: [-3, 1, 4], size: [0.4, 2, 0.4], color: '#C2185B', solid: true },
    // Stalagmites
    { id: 'ccv_stalag1', type: 'cylinder', position: [6, 0.75, 5], size: [0.3, 1.5, 0.3], color: '#4A3A5A', solid: true },
    { id: 'ccv_stalag2', type: 'cylinder', position: [-6, 1, 0], size: [0.35, 2, 0.35], color: '#3A2A4A', solid: true },
    { id: 'ccv_stalag3', type: 'cylinder', position: [0, 0.5, -6], size: [0.25, 1, 0.25], color: '#5A4A6A', solid: true },
    // Cave formation wall
    { id: 'ccv_wall', type: 'box', position: [-4, 1.5, -8], size: [4, 3, 0.5], color: '#3A2A4A', solid: true },
  ],

  // Exits: south, east, west | Spawns: [0,0,-9], [-9,0,0], [9,0,0]
  sky_gallery: [
    // Wind-worn pillars
    { id: 'sg_pillar1', type: 'cylinder', position: [-5, 2.5, 5], size: [0.5, 5, 0.5], color: '#5A6A7A', solid: true },
    { id: 'sg_pillar2', type: 'cylinder', position: [5, 2, 5], size: [0.4, 4, 0.4], color: '#4A5A6A', solid: true },
    { id: 'sg_pillar3', type: 'cylinder', position: [0, 3, 0], size: [0.6, 6, 0.6], color: '#6A7A8A', solid: true },
    // Nest platforms
    { id: 'sg_nest1', type: 'box', position: [-6, 0.3, -4], size: [2, 0.6, 2], color: '#8B7355', solid: true },
    { id: 'sg_nest2', type: 'box', position: [6, 0.3, -4], size: [2, 0.6, 2], color: '#7A6345', solid: true },
    // Sky light (visual glow on ceiling)
    { id: 'sg_skylight', type: 'box', position: [0, 5.9, 0], size: [6, 0.1, 6], color: '#87CEEB', emissive: '#87CEEB', emissiveIntensity: 0.5, solid: false },
  ],

  // Exits: west, south | Spawns: [9,0,0], [0,0,-9]
  bird_origins: [
    // Display cases
    { id: 'bo_case1', type: 'box', position: [-5, 1, -4], size: [1.5, 2, 1.5], color: '#4A5A4A', solid: true },
    { id: 'bo_case2', type: 'box', position: [-5, 1, 4], size: [1.5, 2, 1.5], color: '#4A5A4A', solid: true },
    { id: 'bo_case3', type: 'box', position: [4, 1, 5], size: [1.5, 2, 1.5], color: '#3A4A3A', solid: true },
    // Perch stands
    { id: 'bo_perch1', type: 'cylinder', position: [-2, 1.5, 0], size: [0.15, 3, 0.15], color: '#8B7355', solid: true },
    { id: 'bo_perch2', type: 'cylinder', position: [3, 1.5, -5], size: [0.15, 3, 0.15], color: '#8B7355', solid: true },
    // Branch display (horizontal)
    { id: 'bo_branch', type: 'cylinder', position: [0, 3, 3], size: [0.15, 8, 0.15], rotation: [0, 0, Math.PI / 2], color: '#5A3818', solid: false },
    // Feather fossil display (wall panel)
    { id: 'bo_panel', type: 'box', position: [-11.5, 2, 0], size: [0.1, 2.5, 4], color: '#FF6347', emissive: '#FF6347', emissiveIntensity: 0.1, solid: false },
  ],

  // === WING 4: ICE AGE & MAMMALS ===

  // Exits: north, east, south | Spawns: [0,0,9], [-9,0,0], [0,0,-9]
  ice_age_hall: [
    // Ice blocks (blue translucent boxes)
    { id: 'ia_ice1', type: 'box', position: [5, 0.75, 4], size: [2, 1.5, 2], color: '#A0D8EF', emissive: '#B0C4DE', emissiveIntensity: 0.2, solid: true },
    { id: 'ia_ice2', type: 'box', position: [-5, 0.5, -4], size: [1.5, 1, 1.5], color: '#87CEEB', emissive: '#B0C4DE', emissiveIntensity: 0.15, solid: true },
    { id: 'ia_ice3', type: 'box', position: [5, 0.6, -5], size: [1.8, 1.2, 1.8], color: '#ADD8E6', emissive: '#B0C4DE', emissiveIntensity: 0.2, solid: true },
    // Frozen pillars
    { id: 'ia_pillar1', type: 'cylinder', position: [-5, 2.5, 4], size: [0.5, 5, 0.5], color: '#B0C4DE', emissive: '#B0E0E6', emissiveIntensity: 0.15, solid: true },
    { id: 'ia_pillar2', type: 'cylinder', position: [4, 2, 0], size: [0.4, 4, 0.4], color: '#A0C4CE', solid: true },
    // Frost pattern on floor (visual)
    { id: 'ia_frost', type: 'box', position: [0, 0.02, 0], size: [8, 0.01, 8], color: '#E0F0FF', solid: false },
  ],

  // Exits: west, south | Spawns: [9,0,0], [0,0,-9]
  mammoth_chamber: [
    // Tusk displays (curved cylinders approximated as angled)
    { id: 'mc_tusk1', type: 'cylinder', position: [-5, 1.5, -4], size: [0.2, 3, 0.2], rotation: [0, 0, 0.3], color: '#FFFFF0', solid: true },
    { id: 'mc_tusk2', type: 'cylinder', position: [-3, 1.5, -4], size: [0.2, 3, 0.2], rotation: [0, 0, -0.3], color: '#FFFFF0', solid: true },
    // Ice walls
    { id: 'mc_icewall1', type: 'box', position: [-8, 1.5, 3], size: [1, 3, 5], color: '#A0D8EF', emissive: '#B0E0E6', emissiveIntensity: 0.1, solid: true },
    { id: 'mc_icewall2', type: 'box', position: [5, 1, 5], size: [3, 2, 1], color: '#87CEEB', emissive: '#B0E0E6', emissiveIntensity: 0.1, solid: true },
    // Mammoth platform
    { id: 'mc_platform', type: 'box', position: [0, 0.35, 4], size: [4, 0.7, 3], color: '#4A3A2A', solid: true },
    // Fur sample display
    { id: 'mc_display', type: 'box', position: [5, 1, -5], size: [1.5, 2, 1.5], color: '#3A2A1A', solid: true },
    // Frozen ground patches (visual)
    { id: 'mc_ice_patch', type: 'box', position: [3, 0.02, 0], size: [3, 0.01, 3], color: '#C0E8FF', solid: false },
  ],

  // Exits: north, east | Spawns: [0,0,9], [-9,0,0]
  saber_den: [
    // Rocky outcrops
    { id: 'sd_rock1', type: 'box', position: [-5, 0.8, -5], size: [2.5, 1.6, 2], color: '#5A3A2A', solid: true },
    { id: 'sd_rock2', type: 'box', position: [5, 0.6, -3], size: [2, 1.2, 2.5], color: '#4A2A1A', solid: true },
    { id: 'sd_rock3', type: 'box', position: [0, 0.5, 4], size: [1.5, 1, 1.5], color: '#6A4A3A', solid: true },
    // Bone scatter
    { id: 'sd_bones1', type: 'box', position: [-3, 0.15, 0], size: [1.5, 0.3, 1], color: '#E8D4BE', solid: false },
    { id: 'sd_bones2', type: 'box', position: [3, 0.15, 5], size: [1, 0.3, 1.5], color: '#D8C4AE', solid: false },
    // Den entrance rocks
    { id: 'sd_entrance_l', type: 'box', position: [-3, 1, -8], size: [1.5, 2, 1.5], color: '#4A2A1A', solid: true },
    { id: 'sd_entrance_r', type: 'box', position: [3, 1, -8], size: [1.5, 2, 1.5], color: '#4A2A1A', solid: true },
  ],

  // Exits: west, south | Spawns: [9,0,0], [0,0,-9]
  tar_pits: [
    // Tar pools (dark pits)
    { id: 'tp_tar1', type: 'pit', position: [-4, -0.4, 3], size: [4, 0.1, 4], color: '#0A0A0A', solid: false },
    { id: 'tp_tar2', type: 'pit', position: [4, -0.3, 5], size: [3, 0.1, 3], color: '#1A1A1A', solid: false },
    { id: 'tp_tar3', type: 'pit', position: [-2, -0.3, -4], size: [3, 0.1, 2.5], color: '#0F0F0F', solid: false },
    // Warning barriers (post + rope style)
    { id: 'tp_post1', type: 'cylinder', position: [-6, 0.5, 1], size: [0.1, 1, 0.1], color: '#FFD700', solid: true },
    { id: 'tp_post2', type: 'cylinder', position: [-2, 0.5, 1], size: [0.1, 1, 0.1], color: '#FFD700', solid: true },
    { id: 'tp_rope', type: 'box', position: [-4, 0.7, 1], size: [4, 0.05, 0.05], color: '#FF4500', solid: false },
    // Trapped skeleton (visual)
    { id: 'tp_skeleton', type: 'box', position: [-4, 0.05, 3.5], size: [1, 0.1, 0.5], color: '#E8D4BE', solid: false },
  ],

  // Exits: north, west | Spawns: [0,0,9], [9,0,0]
  cave_paintings: [
    // Stone slabs (like easels showing paintings)
    { id: 'cp_slab1', type: 'box', position: [-5, 1.5, -5], size: [2, 3, 0.3], color: '#6A5A4A', solid: true },
    { id: 'cp_slab2', type: 'box', position: [5, 1.5, -3], size: [0.3, 3, 2], color: '#5A4A3A', solid: true },
    { id: 'cp_slab3', type: 'box', position: [-3, 1.5, 3], size: [2, 3, 0.3], color: '#7A6A5A', solid: true },
    // Fire pits
    { id: 'cp_fire1', type: 'cylinder', position: [0, 0.15, -3], size: [0.6, 0.3, 0.6], color: '#4A3A2A', solid: true },
    { id: 'cp_fire1_glow', type: 'cylinder', position: [0, 0.4, -3], size: [0.3, 0.2, 0.3], color: '#FF4500', emissive: '#FF6600', emissiveIntensity: 0.8, solid: false },
    { id: 'cp_fire2', type: 'cylinder', position: [5, 0.15, 5], size: [0.5, 0.3, 0.5], color: '#4A3A2A', solid: true },
    { id: 'cp_fire2_glow', type: 'cylinder', position: [5, 0.35, 5], size: [0.25, 0.15, 0.25], color: '#FF4500', emissive: '#FF6600', emissiveIntensity: 0.8, solid: false },
  ],

  // === WING 5: ANCIENT EARTH ===

  // Exits: north, east | Spawns: [0,0,9], [-9,0,0]
  volcanic_forge: [
    // Lava channels (glowing red pits)
    { id: 'vf_lava1', type: 'pit', position: [0, -0.3, -3], size: [10, 0.1, 2], color: '#1A0000', solid: false },
    { id: 'vf_lava1_glow', type: 'box', position: [0, -0.15, -3], size: [10, 0.05, 2], color: '#FF2200', emissive: '#FF4500', emissiveIntensity: 0.6, solid: false },
    // Bridge over lava
    { id: 'vf_bridge', type: 'bridge', position: [0, 0.05, -3], size: [2.5, 0.15, 2.5], color: '#4A3A2A', solid: false },
    // Obsidian pillars
    { id: 'vf_obsidian1', type: 'cylinder', position: [-5, 2, 4], size: [0.5, 4, 0.5], color: '#1A1A2A', emissive: '#FF4500', emissiveIntensity: 0.05, solid: true },
    { id: 'vf_obsidian2', type: 'cylinder', position: [5, 1.5, 4], size: [0.4, 3, 0.4], color: '#1A1A2A', emissive: '#FF4500', emissiveIntensity: 0.05, solid: true },
    // Volcanic rock
    { id: 'vf_rock1', type: 'box', position: [6, 0.5, -7], size: [2, 1, 2], color: '#2A1A0A', solid: true },
  ],

  // Exits: west, north | Spawns: [9,0,0], [0,0,9]
  amber_vault: [
    // Amber display cases (golden glowing boxes)
    { id: 'av_case1', type: 'box', position: [-5, 1, -5], size: [1.5, 2, 1.5], color: '#8B6914', emissive: '#FFA500', emissiveIntensity: 0.25, solid: true },
    { id: 'av_case2', type: 'box', position: [-5, 1, 4], size: [1.5, 2, 1.5], color: '#8B6914', emissive: '#FFA500', emissiveIntensity: 0.25, solid: true },
    { id: 'av_case3', type: 'box', position: [4, 1, -3], size: [1.5, 2, 1.5], color: '#8B6914', emissive: '#FFB347', emissiveIntensity: 0.25, solid: true },
    // Golden pillars
    { id: 'av_pillar1', type: 'cylinder', position: [-3, 2.5, 0], size: [0.4, 5, 0.4], color: '#DAA520', emissive: '#FFD700', emissiveIntensity: 0.15, solid: true },
    { id: 'av_pillar2', type: 'cylinder', position: [3, 2.5, 0], size: [0.4, 5, 0.4], color: '#DAA520', emissive: '#FFD700', emissiveIntensity: 0.15, solid: true },
    // Central amber specimen (large)
    { id: 'av_centerpiece', type: 'box', position: [0, 0.6, 0], size: [1.5, 1.2, 1.5], color: '#CC7722', emissive: '#FFA500', emissiveIntensity: 0.4, solid: true },
  ],

  // Exits: south, east | Spawns: [0,0,-9], [-9,0,0]
  crystal_cavern: [
    // Crystal clusters (emissive cylinders)
    { id: 'crv_crystal1', type: 'cylinder', position: [5, 1.5, 3], size: [0.4, 3, 0.4], rotation: [0.2, 0, 0.1], color: '#9370DB', emissive: '#9370DB', emissiveIntensity: 0.5, solid: true },
    { id: 'crv_crystal2', type: 'cylinder', position: [4, 1, 4], size: [0.25, 2, 0.25], rotation: [-0.15, 0, 0.2], color: '#BA55D3', emissive: '#BA55D3', emissiveIntensity: 0.4, solid: true },
    { id: 'crv_crystal3', type: 'cylinder', position: [-5, 2, -4], size: [0.5, 4, 0.5], rotation: [0, 0, -0.1], color: '#7B68EE', emissive: '#7B68EE', emissiveIntensity: 0.5, solid: true },
    { id: 'crv_crystal4', type: 'cylinder', position: [-4, 0.75, 5], size: [0.3, 1.5, 0.3], rotation: [0.1, 0, 0.15], color: '#DA70D6', emissive: '#DA70D6', emissiveIntensity: 0.45, solid: true },
    // Stalagmites
    { id: 'crv_stalag1', type: 'cylinder', position: [0, 0.75, 4], size: [0.35, 1.5, 0.35], color: '#4A4A6A', solid: true },
    { id: 'crv_stalag2', type: 'cylinder', position: [7, 1, 0], size: [0.4, 2, 0.4], color: '#3A3A5A', solid: true },
    // Mineral deposit (floor)
    { id: 'crv_mineral', type: 'box', position: [3, 0.15, -5], size: [2, 0.3, 2], color: '#6A5ACA', emissive: '#9370DB', emissiveIntensity: 0.2, solid: false },
  ],

  // Exits: west, north | Spawns: [9,0,0], [0,0,9]
  petrified_forest: [
    // Petrified tree trunks (cylinders)
    { id: 'pf_trunk1', type: 'cylinder', position: [-5, 1.5, -5], size: [0.6, 3, 0.6], color: '#8B4513', solid: true },
    { id: 'pf_trunk2', type: 'cylinder', position: [3, 2, -3], size: [0.7, 4, 0.7], color: '#6B3410', solid: true },
    { id: 'pf_trunk3', type: 'cylinder', position: [-3, 1, 4], size: [0.5, 2, 0.5], color: '#7A4020', solid: true },
    { id: 'pf_trunk4', type: 'cylinder', position: [5, 2.5, 5], size: [0.8, 5, 0.8], color: '#5A3010', solid: true },
    { id: 'pf_trunk5', type: 'cylinder', position: [-7, 1, 0], size: [0.5, 2, 0.5], color: '#6B3A15', solid: true },
    // Fallen petrified log
    { id: 'pf_fallen', type: 'cylinder', position: [0, 0.4, -7], size: [0.4, 6, 0.4], rotation: [0, 0, Math.PI / 2], color: '#8B5A2B', solid: true },
    // Stone leaf bed (visual)
    { id: 'pf_leaves', type: 'box', position: [-5, 0.05, 3], size: [3, 0.1, 2], color: '#5A4A3A', solid: false },
  ],

  // === WING 6: DISCOVERY & SCIENCE ===

  // Exits: east, north | Spawns: [-9,0,0], [0,0,9]
  dig_site: [
    // Excavation trenches (pits)
    { id: 'ds_trench1', type: 'pit', position: [3, -0.4, -3], size: [4, 0.1, 4], color: '#5A4A2A', solid: false },
    { id: 'ds_trench2', type: 'pit', position: [-3, -0.3, 4], size: [3, 0.1, 3], color: '#4A3A1A', solid: false },
    // Tool tables
    { id: 'ds_table1', type: 'box', position: [5, 0.5, 4], size: [2, 1, 1.5], color: '#8B7355', solid: true },
    { id: 'ds_table2', type: 'box', position: [-5, 0.5, -5], size: [1.5, 1, 1.5], color: '#7A6345', solid: true },
    // Sand piles
    { id: 'ds_sand1', type: 'box', position: [6, 0.35, -6], size: [2, 0.7, 2], color: '#DEB887', solid: true },
    { id: 'ds_sand2', type: 'box', position: [-6, 0.25, 0], size: [1.5, 0.5, 1.5], color: '#D2B48C', solid: true },
    // Grid markers (visual)
    { id: 'ds_grid', type: 'box', position: [3, 0.02, -3], size: [4.5, 0.01, 4.5], color: '#FFD700', solid: false },
  ],

  // Exits: south, east | Spawns: [0,0,-9], [-9,0,0]
  restoration_lab: [
    // Work benches
    { id: 'rl_bench1', type: 'box', position: [5, 0.6, 3], size: [4, 1.2, 1.5], color: '#3A4A4A', solid: true },
    { id: 'rl_bench2', type: 'box', position: [-5, 0.6, 5], size: [4, 1.2, 1.5], color: '#3A4A4A', solid: true },
    { id: 'rl_bench3', type: 'box', position: [0, 0.6, -4], size: [3, 1.2, 1], color: '#2A3A3A', solid: true },
    // Equipment (microscope stand, etc.)
    { id: 'rl_equip1', type: 'cylinder', position: [5, 1.5, 3], size: [0.15, 0.8, 0.15], color: '#20B2AA', solid: false },
    { id: 'rl_equip2', type: 'box', position: [-5, 1.5, 5], size: [0.5, 0.6, 0.5], color: '#20B2AA', emissive: '#20B2AA', emissiveIntensity: 0.15, solid: false },
    // Supply shelf
    { id: 'rl_shelf', type: 'box', position: [8, 1.5, -4], size: [1.5, 3, 4], color: '#2A3A3A', solid: true },
    // Specimen in progress (visual)
    { id: 'rl_specimen', type: 'box', position: [0, 1.3, -4], size: [1.5, 0.1, 0.5], color: '#D8C4AE', solid: false },
  ],

  // Exits: west, north, south | Spawns: [9,0,0], [0,0,9], [0,0,-9]
  timeline_corridor: [
    // Display panels along left wall
    { id: 'tc_panel1', type: 'box', position: [-8, 1.5, -6], size: [0.3, 2.5, 2], color: '#4A4A6A', emissive: '#7B68EE', emissiveIntensity: 0.1, solid: true },
    { id: 'tc_panel2', type: 'box', position: [-8, 1.5, -2], size: [0.3, 2.5, 2], color: '#4A4A6A', emissive: '#6A5ADE', emissiveIntensity: 0.1, solid: true },
    { id: 'tc_panel3', type: 'box', position: [-8, 1.5, 2], size: [0.3, 2.5, 2], color: '#4A4A6A', emissive: '#5A4ACE', emissiveIntensity: 0.1, solid: true },
    { id: 'tc_panel4', type: 'box', position: [-8, 1.5, 6], size: [0.3, 2.5, 2], color: '#4A4A6A', emissive: '#4A3ABE', emissiveIntensity: 0.1, solid: true },
    // Display panels along right wall
    { id: 'tc_panel5', type: 'box', position: [5, 1.5, -6], size: [0.3, 2.5, 2], color: '#4A4A6A', emissive: '#7B68EE', emissiveIntensity: 0.1, solid: true },
    { id: 'tc_panel6', type: 'box', position: [5, 1.5, 2], size: [0.3, 2.5, 2], color: '#4A4A6A', emissive: '#5A4ACE', emissiveIntensity: 0.1, solid: true },
    // Central timeline pillar
    { id: 'tc_pillar', type: 'cylinder', position: [0, 3, 0], size: [0.5, 6, 0.5], color: '#3A3A5A', emissive: '#7B68EE', emissiveIntensity: 0.2, solid: true },
  ],

  // Exits: south, east | Spawns: [0,0,-9], [-9,0,0]
  darwin_study: [
    // Desk
    { id: 'drs_desk', type: 'box', position: [5, 0.5, 4], size: [3, 1, 2], color: '#5A3A1A', solid: true },
    // Bookshelves along wall
    { id: 'drs_shelf1', type: 'box', position: [-8, 2, 0], size: [1.5, 4, 6], color: '#4A2A10', solid: true },
    { id: 'drs_shelf2', type: 'box', position: [8, 2, -4], size: [1.5, 4, 3], color: '#4A2A10', solid: true },
    // Globe stand
    { id: 'drs_globe_stand', type: 'cylinder', position: [3, 0.75, -4], size: [0.15, 1.5, 0.15], color: '#8B7355', solid: true },
    { id: 'drs_globe', type: 'cylinder', position: [3, 1.75, -4], size: [0.5, 1, 0.5], color: '#6B8E23', emissive: '#6B8E23', emissiveIntensity: 0.1, solid: false },
    // Reading chair
    { id: 'drs_chair', type: 'box', position: [0, 0.4, 5], size: [1.2, 0.8, 1.2], color: '#8B4513', solid: true },
    // Specimen jars (visual)
    { id: 'drs_jars', type: 'box', position: [-5, 1, 7], size: [2, 0.6, 0.6], color: '#87CEEB', emissive: '#87CEEB', emissiveIntensity: 0.1, solid: false },
  ],

  // Exits: west | Spawns: [9,0,0]
  museum_vault: [
    // Security barriers (laser-style lines)
    { id: 'mv_barrier1', type: 'box', position: [4, 0.5, -4], size: [0.1, 1, 8], color: '#FF0000', emissive: '#FF0000', emissiveIntensity: 0.4, solid: true },
    { id: 'mv_barrier2', type: 'box', position: [-4, 0.5, 4], size: [0.1, 1, 8], color: '#FF0000', emissive: '#FF0000', emissiveIntensity: 0.4, solid: true },
    // Vault pillars
    { id: 'mv_pillar1', type: 'cylinder', position: [-6, 3, -6], size: [0.6, 6, 0.6], color: '#2A2A4A', emissive: '#FFD700', emissiveIntensity: 0.1, solid: true },
    { id: 'mv_pillar2', type: 'cylinder', position: [6, 3, -6], size: [0.6, 6, 0.6], color: '#2A2A4A', emissive: '#FFD700', emissiveIntensity: 0.1, solid: true },
    { id: 'mv_pillar3', type: 'cylinder', position: [-6, 3, 6], size: [0.6, 6, 0.6], color: '#2A2A4A', emissive: '#FFD700', emissiveIntensity: 0.1, solid: true },
    // Display cases (precious specimens)
    { id: 'mv_case1', type: 'box', position: [0, 1, 0], size: [2, 2, 2], color: '#1A1A3A', emissive: '#FFD700', emissiveIntensity: 0.3, solid: true },
    { id: 'mv_case2', type: 'box', position: [-5, 1, 0], size: [1.5, 2, 1.5], color: '#1A1A3A', emissive: '#FFD700', emissiveIntensity: 0.2, solid: true },
    // Vault door (visual, behind player)
    { id: 'mv_door', type: 'box', position: [11.5, 2, 0], size: [0.3, 4, 4], color: '#4A4A6A', emissive: '#FFD700', emissiveIntensity: 0.05, solid: false },
  ],
};

// Pit zones: rectangles where the player falls if not on a bridge
export interface PitZone {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface BridgeZone {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export const PIT_ZONES: Record<string, PitZone[]> = {
  fossil_hall: [{ minX: -4, maxX: 4, minZ: -3, maxZ: 3 }],
  triassic_dawn: [{ minX: -1.5, maxX: 1.5, minZ: -5, maxZ: 5 }],
  cretaceous_coast: [
    { minX: -5.5, maxX: -0.5, minZ: 0.5, maxZ: 4.5 },
    { minX: 1.5, maxX: 5.5, minZ: 3.5, maxZ: 6.5 },
  ],
  tar_pits: [
    { minX: -6, maxX: -2, minZ: 1, maxZ: 5 },
    { minX: 2.5, maxX: 5.5, minZ: 3.5, maxZ: 6.5 },
    { minX: -3.5, maxX: -0.5, minZ: -5.25, maxZ: -2.75 },
  ],
  volcanic_forge: [{ minX: -5, maxX: 5, minZ: -4, maxZ: -2 }],
  dig_site: [
    { minX: 1, maxX: 5, minZ: -5, maxZ: -1 },
    { minX: -4.5, maxX: -1.5, minZ: 2.5, maxZ: 5.5 },
  ],
};

export const BRIDGE_ZONES: Record<string, BridgeZone[]> = {
  fossil_hall: [{ minX: -1, maxX: 1, minZ: -3, maxZ: 3 }],
  triassic_dawn: [{ minX: -1.75, maxX: 1.75, minZ: -1, maxZ: 1 }],
  volcanic_forge: [{ minX: -1.25, maxX: 1.25, minZ: -4.25, maxZ: -1.75 }],
};
