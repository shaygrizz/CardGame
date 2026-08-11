const fx=(kind,value,target="enemy",extra={})=>({kind,value,target,...extra});

export const CARDS={
  strike:{name:"Radiant Strike",character:"neutral",type:"attack",rarity:"starter",cost:1,effects:[fx("damage",6)],upgrade:{effects:[fx("damage",9)]}},
  guard:{name:"Guardian Stance",character:"neutral",type:"skill",rarity:"starter",cost:1,effects:[fx("block",5,"player")],upgrade:{effects:[fx("block",8,"player")]}},
  moonTiara:{name:"Moon Tiara",character:"moon",type:"attack",rarity:"common",cost:1,effects:[fx("damage",7)],upgrade:{effects:[fx("damage",10)]}},
  moonHealing:{name:"Moon Healing",character:"moon",type:"skill",rarity:"common",cost:1,effects:[fx("heal",6,"player")],upgrade:{effects:[fx("heal",9,"player")]}},
  crescentGuard:{name:"Crescent Guard",character:"moon",type:"skill",rarity:"common",cost:1,effects:[fx("block",8,"player")],upgrade:{effects:[fx("block",12,"player")]}},
  moonlight:{name:"Moonlight",character:"moon",type:"skill",rarity:"common",cost:0,effects:[fx("block",3,"player"),fx("draw",1,"player")],upgrade:{effects:[fx("block",5,"player"),fx("draw",1,"player")]}},
  spiralHeart:{name:"Spiral Heart",character:"moon",type:"attack",rarity:"uncommon",cost:2,effects:[fx("damage",18)],upgrade:{effects:[fx("damage",24)]}},
  silverCrystal:{name:"Silver Crystal",character:"moon",type:"skill",rarity:"rare",cost:2,effects:[fx("heal",12,"player"),fx("block",8,"player")],exhaust:true,upgrade:{cost:1}},
  crystalPower:{name:"Crystal Power",character:"moon",type:"power",rarity:"rare",cost:2,effects:[fx("power","crystalPower","player")],upgrade:{cost:1}},
  purityLight:{name:"Purity Light",character:"moon",type:"attack",rarity:"uncommon",cost:2,effects:[fx("damage",12),fx("status",2,"enemy",{status:"vulnerable"})],upgrade:{effects:[fx("damage",16),fx("status",2,"enemy",{status:"vulnerable"})]}},
  fireSoul:{name:"Fire Soul",character:"mars",type:"attack",rarity:"common",cost:1,effects:[fx("damage",6),fx("status",2,"enemy",{status:"burn"})],upgrade:{effects:[fx("damage",9),fx("status",3,"enemy",{status:"burn"})]}},
  ofuda:{name:"Ofuda",character:"mars",type:"skill",rarity:"common",cost:0,effects:[fx("status",2,"enemy",{status:"burn"})],exhaust:true,upgrade:{effects:[fx("status",4,"enemy",{status:"burn"})]}},
  marsDefense:{name:"Mars Defense",character:"mars",type:"skill",rarity:"common",cost:1,effects:[fx("block",8,"player")],upgrade:{effects:[fx("block",12,"player")]}},
  flameSniper:{name:"Flame Sniper",character:"mars",type:"attack",rarity:"common",cost:1,effects:[fx("damage",8,"enemy",{bonusIf:"burn",bonus:4})],upgrade:{effects:[fx("damage",10,"enemy",{bonusIf:"burn",bonus:6})]}},
  fireChains:{name:"Fire Chains",character:"mars",type:"skill",rarity:"uncommon",cost:1,effects:[fx("status",1,"enemy",{status:"weak"}),fx("status",3,"enemy",{status:"burn"})],upgrade:{effects:[fx("status",2,"enemy",{status:"weak"}),fx("status",4,"enemy",{status:"burn"})]}},
  burningMandala:{name:"Burning Mandala",character:"mars",type:"attack",rarity:"uncommon",cost:2,effects:[fx("damage",5,"enemy",{hits:4})],upgrade:{effects:[fx("damage",6,"enemy",{hits:4})]}},
  akuryoTaisan:{name:"Akuryo Taisan",character:"mars",type:"attack",rarity:"rare",cost:2,effects:[fx("consumeBurn",2)],upgrade:{effects:[fx("consumeBurn",3)]}},
  flameAura:{name:"Flame Aura",character:"mars",type:"power",rarity:"rare",cost:2,effects:[fx("power","flameAura","player")],upgrade:{cost:1}},
  aquaMist:{name:"Aqua Mist",character:"mercury",type:"skill",rarity:"common",cost:1,effects:[fx("status",2,"enemy",{status:"frost"})],upgrade:{effects:[fx("status",4,"enemy",{status:"frost"})]}},
  aquaCutter:{name:"Aqua Cutter",character:"mercury",type:"attack",rarity:"common",cost:1,effects:[fx("damage",6,"enemy",{bonusIf:"frost",bonus:5})],upgrade:{effects:[fx("damage",8,"enemy",{bonusIf:"frost",bonus:7})]}},
  mercuryDefense:{name:"Mercury Defense",character:"mercury",type:"skill",rarity:"common",cost:1,effects:[fx("block",8,"player")],upgrade:{effects:[fx("block",11,"player")]}},
  analysis:{name:"Mercury Analysis",character:"mercury",type:"skill",rarity:"common",cost:1,effects:[fx("draw",2,"player")],upgrade:{cost:0}},
  iceLance:{name:"Ice Lance",character:"mercury",type:"attack",rarity:"common",cost:1,effects:[fx("damage",9),fx("status",1,"enemy",{status:"frost"})],upgrade:{effects:[fx("damage",12),fx("status",2,"enemy",{status:"frost"})]}},
  aquaMirage:{name:"Aqua Mirage",character:"mercury",type:"skill",rarity:"uncommon",cost:2,effects:[fx("status",3,"enemy",{status:"frost"}),fx("status",2,"enemy",{status:"weak"})],upgrade:{cost:1}},
  bubbleSpray:{name:"Bubble Spray",character:"mercury",type:"skill",rarity:"uncommon",cost:1,effects:[fx("block",6,"player"),fx("status",1,"enemy",{status:"weak"})],upgrade:{effects:[fx("block",9,"player"),fx("status",2,"enemy",{status:"weak"})]}},
  freezingPoint:{name:"Freezing Point",character:"mercury",type:"attack",rarity:"rare",cost:2,effects:[fx("frostBurst",5)],upgrade:{effects:[fx("frostBurst",7)]}},
  tacticalMind:{name:"Tactical Mind",character:"mercury",type:"power",rarity:"rare",cost:2,effects:[fx("power","tacticalMind","player")],upgrade:{cost:1}}
};

export const CHARACTERS={
 moon:{name:"Sailor Moon",symbol:"☾",maxHp:76,accent:"#e97aac",role:"Heal and defend",description:"The easiest hero to learn. Heal, block damage, then use strong attacks.",passive:"The first heal in each fight also gives 3 Block.",starter:["strike","strike","strike","strike","guard","guard","guard","guard","moonTiara","moonHealing"]},
 mars:{name:"Sailor Mars",symbol:"火",maxHp:72,accent:"#e85f70",role:"Burn and attack",description:"Put Burn on the enemy, then deal extra damage while it is burning.",passive:"The first Burn you add each turn deals 1 damage now.",starter:["strike","strike","strike","strike","guard","guard","guard","guard","fireSoul","ofuda"]},
 mercury:{name:"Sailor Mercury",symbol:"☿",maxHp:70,accent:"#4aaad8",role:"Slow and weaken",description:"Use Frost and Weak to lower enemy damage and control the fight.",passive:"Every enemy starts with 1 Frost.",starter:["strike","strike","strike","strike","guard","guard","guard","guard","aquaMist","analysis"]}
};

export const ENEMIES={
 youma:{name:"Youma",symbol:"幽",maxHp:42,pattern:[{type:"attack",value:7},{type:"attack",value:10},{type:"block",value:8}]},
 droid:{name:"Droid",symbol:"◈",maxHp:48,pattern:[{type:"block",value:10},{type:"attack",value:8},{type:"attack",value:12}]},
 cardian:{name:"Cardian",symbol:"♠",maxHp:52,pattern:[{type:"attack",value:6},{type:"buff",value:2},{type:"attack",value:11}]},
 darkSoldier:{name:"Dark Soldier",symbol:"†",maxHp:55,pattern:[{type:"debuff",status:"weak",value:2},{type:"attack",value:10},{type:"attack",value:14}]},
 shadowKnight:{name:"Shadow Knight",symbol:"♜",maxHp:92,elite:true,pattern:[{type:"attack",value:13},{type:"block",value:14},{type:"debuff",status:"vulnerable",value:2},{type:"attack",value:20}]},
 queenBeryl:{name:"Queen Beryl",symbol:"♛",maxHp:180,boss:true,pattern:[{type:"attack",value:12},{type:"block",value:14},{type:"debuff",status:"vulnerable",value:2},{type:"attack",value:18}]}
};

export const RELICS={
 silverShard:{name:"Silver Shard",icon:"◇",description:"Heal 5 HP at the start of combat.",hook:"combatStart"},
 moonStick:{name:"Moon Stick",icon:"☽",description:"First healing card each combat costs 1 less.",hook:"cardCost"},
 marsOfuda:{name:"Mars Ofuda",icon:"炎",description:"Whenever Burn is applied, gain 1 Block.",hook:"statusApplied"},
 mercuryComputer:{name:"Mercury Computer",icon:"⌘",description:"Draw 1 extra card on turn one.",hook:"turnStart"},
 jupiterTiara:{name:"Jupiter Tiara",icon:"⚡",description:"Every third Attack deals 5 bonus damage.",hook:"cardPlayed"},
 venusChain:{name:"Venus Chain",icon:"♡",description:"Start each combat with 4 Block.",hook:"combatStart"},
 garnetOrb:{name:"Garnet Orb",icon:"◉",description:"Frost reduces attacks by 2 more.",hook:"intent"},
 lunaBell:{name:"Luna's Bell",icon:"✦",description:"Gain 10 extra Gold after combat.",hook:"reward"},
 crystalBrooch:{name:"Crystal Brooch",icon:"❖",description:"Increase Max HP by 8 on pickup.",hook:"pickup"}
};

export const EVENTS=[
 {id:"shrine",title:"Silver Crystal Shrine",text:"A pale crystal hums inside a ruined shrine. Its light feels warm—and hungry.",choices:[{label:"Touch the crystal (lose 8 HP, gain a relic)",action:"shrine"},{label:"Offer a prayer (heal 12 HP)",action:"pray"},{label:"Leave",action:"leave"}]},
 {id:"luna",title:"A Cat Beneath the Stars",text:"A black cat with a crescent mark slips into an alley, then looks back as if expecting you.",choices:[{label:"Follow Luna (gain a card and 18 Gold)",action:"luna"},{label:"Rest here (heal 8 HP)",action:"rest"}]},
 {id:"tuxedo",title:"A Rose in the Dark",text:"A rose pins a warning to the wall: “The shortcut is dangerous. Naturally, it is also faster.”",choices:[{label:"Take the risk (lose 12 HP, gain 70 Gold)",action:"risk"},{label:"Accept the warning (gain 6 Max HP)",action:"warning"}]}
];

export function cardDescription(card,up=false){
 const c=up&&card.upgrade?{...card,...card.upgrade}:card; const effects=c.effects||card.effects; const parts=[];
 for(const e of effects){
  if(e.kind==="damage")parts.push(`Deal ${e.value} damage${e.hits?` ${e.hits} times`:""}${e.bonusIf?`. +${e.bonus} if ${e.bonusIf}`:""}`);
  if(e.kind==="block")parts.push(`Gain ${e.value} Block`); if(e.kind==="heal")parts.push(`Heal ${e.value} HP`);
  if(e.kind==="status")parts.push(`Apply ${e.value} ${e.status}`); if(e.kind==="draw")parts.push(`Draw ${e.value}`);
  if(e.kind==="power")parts.push(e.value==="crystalPower"?"Whenever you heal, gain 3 Block":e.value==="flameAura"?"Burn loses no stacks":"Draw 1 extra card each turn");
  if(e.kind==="consumeBurn")parts.push(`Deal 18 + ${e.value}× Burn, then consume Burn`); if(e.kind==="frostBurst")parts.push(`Deal ${e.value} damage per Frost, then consume Frost`);
 }
 if(c.exhaust||card.exhaust)parts.push("Exhaust"); return parts.join(". ")+".";
}
