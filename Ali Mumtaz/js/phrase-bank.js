// phrase-bank.js — data for the "AI" suggestion engine
window.PhraseBank = {

  // Weak/passive openings that should be rewritten
  weakOpeners: [
    'responsible for',
    'in charge of',
    'duties included',
    'worked on',
    'helped with',
    'helped to',
    'helped',
    'tasked with',
    'assisted in',
    'assisted with',
    'assisted',
    'did',
    'made',
    'was part of',
    'participated in'
  ],

  // Strong action verbs grouped by category
  strongVerbs: {
    leadership:  ['Led', 'Directed', 'Spearheaded', 'Orchestrated', 'Coordinated', 'Managed'],
    delivery:    ['Delivered', 'Shipped', 'Launched', 'Deployed', 'Released'],
    building:    ['Built', 'Developed', 'Engineered', 'Designed', 'Architected', 'Implemented'],
    improvement: ['Improved', 'Optimized', 'Streamlined', 'Accelerated', 'Reduced', 'Increased'],
    analysis:    ['Analyzed', 'Investigated', 'Evaluated', 'Researched', 'Audited'],
    collaboration:['Collaborated with', 'Partnered with', 'Worked alongside']
  },

  // Suggested rewrite for each weak opener
  rewriteMap: {
    'responsible for': 'Led / Managed / Owned',
    'in charge of':    'Led / Owned',
    'duties included': 'Delivered / Executed',
    'worked on':       'Built / Developed / Designed',
    'helped with':     'Contributed to / Supported',
    'helped to':       'Contributed to / Supported',
    'helped':          'Contributed to / Supported',
    'tasked with':     'Led / Executed',
    'assisted in':     'Contributed to / Supported',
    'assisted with':   'Contributed to / Supported',
    'assisted':        'Contributed to / Supported',
    'did':             'Delivered / Executed / Completed',
    'made':            'Built / Designed / Created',
    'was part of':     'Contributed to / Collaborated on',
    'participated in': 'Contributed to / Collaborated on'
  },

  // Quantified-impact templates for bullets that lack numbers
  impactTemplates: [
    '<Action verb> X to achieve Y%, resulting in Z',
    'Reduced <metric> by <N>% by <how>',
    'Increased <metric> by <N>% within <timeframe>',
    'Delivered <output> for <N> users / customers / stakeholders',
    'Saved <N> hours / $<N> per <period> by <how>'
  ],

  // Common stop words — filtered out of JD keyword extraction
  stopWords: new Set([
    'a','an','the','and','or','but','if','then','to','of','in','on','at','for','by','with','from','as','is','are','was','were','be','been','being','have','has','had','do','does','did','this','that','these','those','it','its','will','would','can','could','should','may','might','must','about','into','over','under','more','most','some','any','all','no','not','our','your','their','his','her','they','we','you','i','he','she','them','us','my','me'
  ]),

  // Recommended ATS section names — checked for resume completeness
  requiredSections: ['experience', 'education', 'skills']
};
