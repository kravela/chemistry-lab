export const CHEMICALS = {
  WATER: { id: 'WATER', name: 'Water', color: 'var(--chem-water)', type: 'neutral' },
  ACID: { id: 'ACID', name: 'Hydrochloric Acid', color: 'var(--chem-acid)', type: 'acid' },
  BASE: { id: 'BASE', name: 'Sodium Hydroxide', color: 'var(--chem-base)', type: 'base' },
  BAKING_SODA: { id: 'BAKING_SODA', name: 'Baking Soda', color: '#fefca1', type: 'base' },
  VINEGAR: { id: 'VINEGAR', name: 'Vinegar', color: '#fcd34d', type: 'acid' },
  SODIUM: { id: 'SODIUM', name: 'Sodium Metal', color: '#94a3b8', type: 'reactive' }
};

// Rules: [chemA, chemB] -> { resultColor, message, effect }
export const REACTIONS = [
  {
    reactants: ['ACID', 'BASE'],
    result: {
      color: 'var(--chem-neutral)',
      message: 'Neutralization! Formed Salt and Water.',
      effect: 'bubble'
    }
  },
  {
    reactants: ['VINEGAR', 'BAKING_SODA'],
    result: {
      color: 'var(--chem-smoke)',
      message: 'Carbon Dioxide generated! (Bubbling)',
      effect: 'explode'
    }
  },
  {
    reactants: ['WATER', 'SODIUM'],
    result: {
      color: 'var(--chem-base)',
      message: 'Violent Reaction! Formed Sodium Hydroxide + Hydrogen Gas.',
      effect: 'explode'
    }
  }
];

export const checkReaction = (currentContents, newChemicalId) => {
  if (currentContents.length === 0) return null;
  // Check against the existing contents
  for (const reaction of REACTIONS) {
    const hasA = currentContents.includes(reaction.reactants[0]) || newChemicalId === reaction.reactants[0];
    const hasB = currentContents.includes(reaction.reactants[1]) || newChemicalId === reaction.reactants[1];
    
    // Ensure the new chemical is part of this reaction so old reactions don't refire
    const isNewChemInvolved = reaction.reactants.includes(newChemicalId);
    
    if (hasA && hasB && isNewChemInvolved) {
      return reaction.result;
    }
  }
  return null;
}
