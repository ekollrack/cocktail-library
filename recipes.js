const recipes = [
  {
    id: 1,
    name: "Aperol Spritz",
    spirit: "Spritz",
    glassware: "Wine glass",
    ingredients: [
      "3 oz Prosecco",
      "2 oz Aperol",
      "1 oz soda water",
      "Orange slice for garnish"
    ],
    instructions: [
      "Fill a large wine glass with ice.",
      "Pour in the Prosecco, followed by the Aperol.",
      "Top with soda water and give it one gentle stir.",
      "Garnish with an orange slice."
    ]
  },
  {
    id: 2,
    name: "Cosmo",
    spirit: "Vodka",
    glassware: "Martini glass",
    ingredients: [
      "2 oz vodka",
      "1 oz orange liqueur",
      "1 oz unsweetened cranberry juice",
      "1/2 oz fresh lime juice",
      "Lime wheel or orange twist for garnish"
    ],
    instructions: [
      "Chill a martini glass.",
      "Add the vodka, orange liqueur, cranberry juice, and lime juice to a shaker filled with ice.",
      "Shake for about 15 seconds, until the shaker is frosty.",
      "Strain into the chilled martini glass.",
      "Garnish with a lime wheel or orange twist."
    ]
  },
  {
    id: 3,
    name: "Daiquiri",
    spirit: "Rum",
    glassware: "Martini glass",
    ingredients: [
      "2 oz white rum",
      "1 oz fresh lime juice",
      "3/4 oz simple syrup",
      "Lime wheel for garnish"
    ],
    instructions: [
      "Chill a martini glass.",
      "Add the rum, lime juice, and simple syrup to a shaker filled with ice.",
      "Shake for 10 to 15 seconds, until the shaker is frosty.",
      "Strain into the chilled martini glass.",
      "Garnish with a lime wheel."
    ]
  },
  {
    id: 4,
    name: "Dirty Shirley",
    spirit: "Vodka",
    glassware: "Highball glass",
    ingredients: [
      "2 oz vodka",
      "1 oz grenadine",
      "4 oz Sprite or other lemon-lime soda",
      "Maraschino cherry for garnish"
    ],
    instructions: [
      "Fill a highball glass with ice.",
      "Add the vodka and grenadine.",
      "Top with lemon-lime soda and stir gently to combine.",
      "Garnish with a cherry and serve with a straw."
    ]
  },
  {
    id: 5,
    name: "Gin Collins",
    spirit: "Gin",
    glassware: "Highball glass",
    ingredients: [
      "2 oz gin",
      "1 oz fresh lemon juice",
      "3/4 oz simple syrup",
      "2 oz soda water, to top",
      "Lemon slice for garnish"
    ],
    instructions: [
      "Add the gin, lemon juice, and simple syrup to a shaker filled with ice.",
      "Shake for 10 to 15 seconds.",
      "Strain into a highball glass filled with fresh ice.",
      "Top with soda water and give it one gentle stir.",
      "Garnish with a lemon slice."
    ]
  },
  {
    id: 6,
    name: "Gimlet",
    spirit: "Gin",
    glassware: "Martini glass",
    ingredients: [
      "2 oz gin",
      "3/4 oz fresh lime juice",
      "3/4 oz simple syrup",
      "Lime wheel for garnish"
    ],
    instructions: [
      "Chill a martini glass.",
      "Add the gin, lime juice, and simple syrup to a shaker filled with ice.",
      "Shake for about 15 seconds, until the shaker is frosty.",
      "Strain into the chilled martini glass.",
      "Garnish with a lime wheel."
    ]
  },
  {
    id: 7,
    name: "Gin Martini",
    spirit: "Gin",
    glassware: "Martini glass",
    ingredients: [
      "2 1/2 oz gin",
      "1/2 oz dry vermouth",
      "Olive or lemon twist for garnish"
    ],
    instructions: [
      "Chill a martini glass.",
      "Fill a mixing glass with ice, then add the gin and dry vermouth.",
      "Stir with a bar spoon for 20 to 30 seconds, until very cold.",
      "Strain into the chilled martini glass.",
      "Garnish with an olive, or twist a strip of lemon peel over the drink to release its oils and drop it in."
    ]
  },
  {
    id: 8,
    name: "Hugo Spritz",
    spirit: "Spritz",
    glassware: "Wine glass",
    ingredients: [
      "4 mint leaves",
      "4 oz Prosecco",
      "1 oz elderflower liqueur",
      "1 oz soda water",
      "Mint sprig for garnish"
    ],
    instructions: [
      "Slap the mint leaves between your palms to release their aroma, then place them in a wine glass.",
      "Add the elderflower liqueur and gently muddle the mint leaves.",
      "Fill the glass with ice, then add the Prosecco.",
      "Top with soda water and stir gently.",
      "Garnish with a mint sprig."
    ]
  },
  {
    id: 9,
    name: "Lemon Drop Martini",
    spirit: "Vodka",
    glassware: "Martini glass",
    ingredients: [
      "2 oz vodka",
      "1 oz fresh lemon juice",
      "3/4 oz triple sec",
      "3/4 oz simple syrup",
      "Sugar for the rim (optional)",
      "Lemon twist for garnish"
    ],
    instructions: [
      "Chill a martini glass and prepare the sugar rim, if using.",
      "Add the vodka, lemon juice, triple sec, and simple syrup to a shaker filled with ice.",
      "Shake for about 15 seconds, until the shaker is frosty.",
      "Strain into the chilled glass.",
      "Garnish with a lemon twist."
    ]
  },
  {
    id: 10,
    name: "Lemon Lavender Mojito",
    spirit: "Rum",
    glassware: "Highball glass",
    ingredients: [
      "5 mint leaves",
      "2 oz white rum",
      "1 oz fresh lemon juice",
      "3/4 oz lavender syrup",
      "Soda water to top",
      "Mint sprig for garnish"
    ],
    instructions: [
      "Place the mint leaves and lavender syrup in a shaker. Gently press the mint with a muddler or the back of a spoon to release its aroma without shredding it.",
      "Add the rum and lemon juice, then shake for 10 to 15 seconds.",
      "Strain into a highball glass filled with ice.",
      "Top with soda water and stir gently.",
      "Garnish with a mint sprig."
    ]
  },
  {
    id: 11,
    name: "Margarita",
    spirit: "Tequila",
    glassware: "Rocks glass",
    ingredients: [
      "2 oz tequila",
      "1 oz orange liqueur",
      "1 oz fresh lime juice",
      "1/2 oz simple syrup or agave (optional)",
      "Salt or sugar for the rim (optional)",
      "Lime wedge for garnish"
    ],
    instructions: [
      "If using a rim, rub a lime wedge around the outer edge of a rocks glass and dip it into a plate of salt or sugar.",
      "Add the tequila, orange liqueur, lime juice, and sweetener (if using) to a shaker filled with ice.",
      "Shake for about 15 seconds, until the shaker is frosty.",
      "Strain over fresh ice into the prepared glass.",
      "Garnish with a lime wedge."
    ]
  },
  {
    id: 12,
    name: "Mojito",
    spirit: "Rum",
    glassware: "Highball glass",
    ingredients: [
      "5 mint leaves",
      "2 oz white rum",
      "1 oz fresh lime juice",
      "1/2 oz simple syrup",
      "Soda water to top",
      "Mint sprig for garnish"
    ],
    instructions: [
      "Place the mint leaves and simple syrup in a shaker. Gently press the mint with a muddler or the back of a spoon to release its aroma without shredding it.",
      "Add the rum and lime juice, then shake for 10 to 15 seconds.",
      "Strain into a highball glass filled with ice.",
      "Top with soda water and stir gently.",
      "Garnish with a mint sprig."
    ]
  },
  {
    id: 13,
    name: "Moscow Mule",
    spirit: "Vodka",
    glassware: "Copper mug",
    ingredients: [
      "2 oz vodka",
      "4 oz ginger beer",
      "Squeeze of 1/4 lime",
      "Lime wedge for garnish"
    ],
    instructions: [
      "Fill a copper mug (or tall glass) with ice.",
      "Add the vodka.",
      "Top with ginger beer and squeeze in the lime juice.",
      "Stir gently.",
      "Garnish with a lime wedge and serve right away."
    ]
  },
  {
    id: 15,
    name: "Paloma",
    spirit: "Tequila",
    glassware: "Highball glass",
    ingredients: [
      "2 oz tequila",
      "2 oz grapefruit juice",
      "1/2 oz fresh lime juice",
      "2 oz sparkling water, to top",
      "Salt for the rim (optional)",
      "Lime wedge for garnish"
    ],
    instructions: [
      "If using a salted rim, rub a lime wedge around the outer edge of a highball glass and dip it into a plate of salt.",
      "Fill the glass with ice.",
      "Add the tequila, grapefruit juice, and lime juice.",
      "Top with sparkling water and stir gently.",
      "Garnish with a lime wedge."
    ]
  },
  {
    id: 16,
    name: "Sarti Spritz",
    spirit: "Spritz",
    glassware: "Wine glass",
    ingredients: [
      "3 oz Prosecco",
      "2 oz Sarti",
      "1 oz soda water",
      "Grapefruit or lime slice for garnish"
    ],
    instructions: [
      "Fill a large wine glass with ice.",
      "Pour in the Prosecco, followed by the Sarti.",
      "Top with soda water and give it one gentle stir.",
      "Garnish with a grapefruit or lime slice."
    ]
  },
  {
    id: 17,
    name: "St-Germain Cosmo",
    spirit: "Vodka",
    glassware: "Martini glass",
    ingredients: [
      "2 oz vodka",
      "1 oz elderflower liqueur",
      "1 oz cranberry juice",
      "1/2 oz fresh lime juice",
      "Lime wheel for garnish"
    ],
    instructions: [
      "Chill a martini glass.",
      "Add the vodka, elderflower liqueur, cranberry juice, and lime juice to a shaker filled with ice.",
      "Shake for about 15 seconds, until the shaker is frosty.",
      "Strain into the chilled martini glass.",
      "Garnish with a lime wheel."
    ]
  },
  {
    id: 18,
    name: "Vodka Martini",
    spirit: "Vodka",
    glassware: "Martini glass",
    ingredients: [
      "2 1/2 oz vodka",
      "1/2 oz dry vermouth",
      "Olive or lemon twist for garnish"
    ],
    notes: "Prefer it shaken? Shake with ice for 10 to 15 seconds instead of stirring.",
    instructions: [
      "Chill a martini glass.",
      "Fill a mixing glass with ice, then add the vodka and dry vermouth.",
      "Stir with a bar spoon for 20 to 30 seconds, until very cold.",
      "Strain into the chilled martini glass.",
      "Garnish with an olive, or twist a strip of lemon peel over the drink to release its oils and drop it in."
    ]
  },
  {
    id: 19,
    name: "Yoyo",
    spirit: "Gin",
    glassware: "Champagne flute",
    ingredients: [
      "1 1/2 oz gin",
      "1 1/2 oz Aperol",
      "1 1/2 oz grapefruit liqueur",
      "1 1/2 oz fresh lemon juice"
    ],
    notes: "Vodka can be substituted for the gin.",
    instructions: [
      "Add the gin, Aperol, grapefruit liqueur, and lemon juice to a shaker filled with ice.",
      "Shake hard for about 15 seconds, until the shaker is frosty.",
      "Strain into a champagne flute and serve."
    ]
  }
];