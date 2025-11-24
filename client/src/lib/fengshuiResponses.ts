// Rotating Fengshui master responses with authentic wisdom //todo: remove mock functionality

type ItemType = 'bed' | 'desk' | 'plant';

const bedResponses = [
  "The bed represents your foundation of rest and renewal. Position it in the commanding position - where you can see the door while lying down, yet not directly in line with it. North brings deep tranquility, while East welcomes the morning sun's gentle energy. This arrangement allows protective chi to circulate freely around you during sleep.",
  
  "In classical Fengshui, the bed's placement governs the quality of your dreams and vitality. Face the headboard toward a solid wall for stability - this is your mountain of support. Avoid placing it beneath beams or sloped ceilings, as these press down upon your energy field. The space beneath should remain clear, allowing chi to flow freely.",
  
  "Your sleeping direction influences the cosmic forces that nourish you through rest. North aligns with the magnetic field, promoting deeper sleep and inner calm. East captures the ascending yang energy of dawn, bringing vitality and new beginnings. Consider your personal Kua number for even greater harmony, though these cardinal directions serve most well.",
  
  "The ancients taught that one-third of life unfolds in slumber - thus the bed merits great attention. Keep it away from mirrors that face you, for they activate energy when stillness is needed. Position nightstands symmetrically on both sides to invite balanced partnership energy, even if you sleep alone. This creates wholeness in the sleeping sanctuary.",
  
  "Observe the bedroom's bagua: the bed should anchor the room's energy without blocking natural pathways. Leave space for chi to meander around all sides, like a gentle stream flowing around a peaceful boulder. The wall behind provides backing - your celestial support - while the view ahead opens to life's possibilities. This is the Tao of restful placement.",
];

const deskResponses = [
  "The scholar's desk demands the commanding position - face an expansive view while sensing who approaches from behind. This posture embodies the wisdom of the tortoise: solid shell of support at your back, clear vision ahead. Southeast governs wealth and growth; position here for career advancement. North brings deep focus and inner knowing.",
  
  "In traditional teachings, your desk orientation shapes the quality of your thoughts. Sit with a solid wall behind you - this is your mountain, offering stability and protection. Face toward the door or window to welcome opportunities and inspiration. Avoid sitting with your back to the entrance, for this creates subconscious unease that scatters concentration.",
  
  "The direction you face while working channels specific cosmic energies. Southeast, the wood element direction, promotes growth, creativity, and financial prosperity. East brings health and family harmony - excellent for collaborative work. North, the water element, deepens wisdom and supports scholarly pursuits. Choose according to your work's nature.",
  
  "Your workspace is a microcosm of your mind's landscape. Keep the desktop clear with purposeful items only - each object either serves function or inspires spirit. The left side (dragon) should be slightly higher than the right (tiger), representing active yang balanced with receptive yin. Place a lamp or plant in the wealth corner (far left rear) to activate abundance.",
  
  "Ancient masters observed that study and work are yang activities, requiring supportive environmental chi. Position your desk diagonally to the door - the 'command position' - so you see anyone entering without directly facing the threshold. This allows focus to deepen while remaining aware. Natural light from the left side illuminates without glare, mimicking the sun's arc and supporting clear vision.",
];

const plantResponses = [
  "Plants are living conduits of growing chi, connecting earth and heaven in your dwelling. The East, where the sun rises, feeds wood element energy - perfect for vibrant growth. Southeast magnifies this with prosperity chi. Choose plants with rounded leaves like jade or peace lily; they gather beneficial energy. Avoid thorny or spiky plants indoors, save for protection near external doors.",
  
  "In the Fengshui garden of your home, each plant serves as a green ambassador of vitality. Place them where they receive natural light - this honors their nature and keeps chi fresh and flowing. The living room welcomes plants as social energy enhancers. Keep them from the bedroom, where their active yang energy can disturb deep yin rest. The kitchen accepts herbs that nourish both food and fortune.",
  
  "Healthy, thriving plants amplify positive chi; thus care for them as honored guests. Brown leaves or dying plants drain energy - remove them promptly. Bamboo brings blessing and flexibility, growing toward light as we grow toward wisdom. The money plant (jade) in the wealth sector attracts abundance. Leafy ferns soften sharp corners where sha chi might gather.",
  
  "The ancient art places plants strategically as living Fengshui cures. East and Southeast, both wood element zones, naturally support green growing things. A plant near the entrance welcomes visitors with vital energy. In the office's Southeast corner, it activates career growth. Avoid placing large plants in the center of rooms - they can obstruct the smooth flow of energy throughout the space.",
  
  "Trees and plants breathe life force into your environment, purifying both air and subtle energy. Choose varieties matching the five elements: bamboo for wood, flowering plants for fire, succulents for earth. Round-leafed plants gather and circulate beneficial chi. Place them in areas needing more life - dark corners, long hallways. Let them drink natural light's yang energy to share vibrant chi throughout your dwelling.",
];

// Track the last used index for each type
const messageCounters: Record<ItemType, number> = {
  bed: 0,
  desk: 0,
  plant: 0,
};

export function getRotatingResponse(type: ItemType): string {
  const responses = type === 'bed' ? bedResponses : type === 'desk' ? deskResponses : plantResponses;
  
  // Get current index and rotate
  const currentIndex = messageCounters[type];
  messageCounters[type] = (currentIndex + 1) % responses.length;
  
  return responses[currentIndex];
}

export function detectItemType(message: string): ItemType | null {
  const msg = message.toLowerCase();
  
  if (msg.includes('bed') || msg.includes('bedroom') || msg.includes('sleep') || msg.includes('rest')) {
    return 'bed';
  }
  
  if (msg.includes('desk') || msg.includes('office') || msg.includes('work') || msg.includes('study')) {
    return 'desk';
  }
  
  if (msg.includes('plant') || msg.includes('green') || msg.includes('garden') || msg.includes('tree') || msg.includes('growth')) {
    return 'plant';
  }
  
  return null;
}

// Legacy fallback responses for other topics //todo: remove mock functionality
export function getGeneralResponse(message: string): string {
  const msg = message.toLowerCase();
  
  if (msg.includes('color') || msg.includes('paint')) {
    return "Colors carry the five elements' essence. Earth tones - terracotta, ochre, beige - ground and stabilize energy. Water blues bring calm and flowing abundance. Wood greens promote growth and vitality. Fire reds activate passion but use sparingly. Metal whites and grays clarify and focus. Choose colors that balance your space's current energy.";
  }
  
  if (msg.includes('mirror') || msg.includes('reflection')) {
    return "Mirrors are potent tools - they double what they reflect, for better or worse. Place them to expand beautiful views or bring in natural light. Avoid mirrors facing the bed, as they disturb rest's yin energy. A mirror facing the dining table symbolically doubles abundance. Use them consciously, never haphazardly, for they are energy amplifiers.";
  }
  
  if (msg.includes('water') || msg.includes('fountain')) {
    return "Water is the element of wealth and flow in Fengshui tradition. A fountain in the North sector supports career advancement, while Southeast position activates prosperity chi. Keep water features clean and flowing - stagnant water breeds stagnant energy. Avoid water elements in the bedroom; their active nature disrupts the stillness needed for rest.";
  }
  
  if (msg.includes('door') || msg.includes('entrance') || msg.includes('entry')) {
    return "The main entrance is the 'mouth of chi' - where all life force energy enters your dwelling. Keep this threshold impeccably clean, well-lit, and welcoming. Remove obstacles that block the door's full opening. A healthy plant or uplifting artwork near the entrance sets positive intention. Ensure the path to your door is clear and inviting.";
  }
  
  // Default wisdom
  const defaultResponses = [
    "In Fengshui wisdom, we observe energy's subtle dance through space. Chi flows like water - it prefers gentle curves to sharp angles, seeks balance between stillness and movement. Consider how energy moves through your environment. Does it flow smoothly or encounter obstacles? Adjust with intention.",
    
    "The ancient masters taught us to live in harmony with our surroundings. Every object, color, and direction carries energetic qualities. By understanding these relationships and applying them thoughtfully, we create spaces that support our highest aspirations. What aspect of your life seeks greater harmony?",
    
    "Balance is the heart of Fengshui practice. Yin and yang, the five elements, form and formlessness - all seek equilibrium. Observe your space with fresh eyes: Where is there excess? Where is there lack? Small adjustments made with awareness can shift energy profoundly. Trust your intuition as your guide.",
    
    "Remember, true Fengshui begins with intention and awareness, not mere arrangement. The physical placement matters, yes, but your conscious presence activates the energy. As you organize your space with these principles, hold in mind your deepest aspirations. Let your environment become a mirror of your best self.",
  ];
  
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}
