// Quiz Data: 2 sections (NEWATER and the Barrage & Singapire Sustainable Gallery (SSG))
const QUIZ_DATA = [
  {
    title: 'NEWATER and the Barrage',
    data: [
      {
        id: 1,
        image: require('./img/Quiz/Barrage With People.jpg'),
        correctAnswer: "Tourist attraction",
        options: ["Water supply", "Flood control", "Lifestyle attraction", "Tourist attraction"],
        question: "Which is NOT a main benefit of Marina Barrage?"
      },
      {
        id: 2,
        image: require('./img/Quiz/4 National Taps.jpg'),
        correctAnswer: "Pumping groundwater",
        options: ["Recycling waste water", "Pumping groundwater", "Collecting rainwater", "Purifying freshwater from the sea"],
        question: "Which one of the following is not one of the four National Taps?"
      },
      {
        id: 3,
        image: require('./img/Quiz/NEWater Treatment Process.jpg'),
        correctAnswer: "Microfiltration → Reverse Osmosis → UV Disinfection",
        options: ["Filtration → Boiling → Chlorination", "Microfiltration → Reverse Osmosis → UV Disinfection", "Sedimentation → Aeration → Distillation", "Coagulation → Flocculation → Evaporation"],
        question: "Which of the following best describes the NEWater 3-step treatment process?"
      }
    ]
  },
  {
    title: 'Singapire Sustainable Gallery (SSG)',
    data: [
      {
        id: 4,
        image: require('./img/Quiz/SG Recycling Bins.jpg'),
        correctAnswer: "Used Tissue",
        options: ["Drink Cans", "Used Tissue", "Plastic Bottles", "Glass Jars"],
        question: "Which items cannot be recycled?"
      },
      {
        id: 5,
        image: require('./img/Quiz/Concrete Block at Stamford Cannal.jpg'),
        correctAnswer: "Reduce Orchard Road flooding",
        options: ["Beautify Orchard Road", "Improve Marina Reservoir water", "Reduce Orchard Road flooding", "Expand Grange Road walkway"],
        question: "What was the main goal of the Stamford Diversion Canal and Detention Tank project?"
      }
    ]
  }
];

// Information Data: 2 sections (NEWATER and the Barrage & Singapire Sustainable Gallery (SSG))
const INFORMATION_DATA = [
  {
    title: 'NEWATER and the Barrage',
    data: [
      {
        id: 1,
        image: require('./img/Information/4 National Taps.jpg'),
        description: 'Singapore’s water strategy is built on the Four National Taps: local catchment water, imported water from Johor, NEWater, and desalinated water. This diversified approach ensures water security despite limited natural resources. Visitors can learn how each tap contributes to the nation’s resilience, with NEWater and desalination playing increasingly vital roles in meeting future demand.'
      },
      {
        id: 2,
        image: require('./img/Information/Barrage With People.jpg'),
        description: 'Marina Barrage is more than just a piece of water infrastructure—it’s a beloved recreational space for locals and tourists alike. The rooftop lawn offers panoramic views of the city skyline and is a popular spot for kite flying, picnics, and photography. The Barrage exemplifies how Singapore integrates utility with lifestyle, turning engineering marvels into community spaces.'
      },
      {
        id: 3,
        image: require('./img/Information/deep tunnel sewerage system.jpg'),
        description: 'The Deep Tunnel Sewerage System (DTSS) is a massive underground network that channels used water by gravity to centralized treatment plants. Completed in phases, DTSS replaces older systems like the night soil bucket method and enables efficient water reclamation. Visitors can explore a life-sized tunnel replica and learn how treated used water is transformed into NEWater.'
      },
      {
        id: 4,
        image: require('./img/Information/marina barrage dam.jpg'),
        description: 'The Marina Barrage dam spans 350 meters across Marina Channel, forming Singapore’s 15th reservoir. It plays a crucial role in flood control by regulating water levels during heavy rain and high tide. The dam also supports water supply and serves as a tidal barrier, protecting low-lying city areas like Chinatown and Boat Quay from flooding.'
      },
      {
        id: 5,
        image: require('./img/Information/model crest gates and drainage pumps.jpg'),
        description: 'This model demonstrates how crest gates and drainage pumps work together to manage excess rainwater. During low tide, gates are lowered to release water into the sea. During high tide, gates are raised to block seawater, and pumps are activated to drain rainwater. These mechanisms are essential to keeping Singapore’s city center flood-free.'
      },
      {
        id: 6,
        image: require('./img/Information/model of barrage dam.jpg'),
        description: 'A detailed scale model of the Marina Barrage dam helps visitors visualize how the structure functions. The model showcases the integration of crest gates, reservoir boundaries, and water flow channels, offering insights into how engineering design supports Singapore’s water management and urban planning goals.'
      },
      {
        id: 7,
        image: require('./img/Information/Model of Dam (Another Version).jpg'),
        description: 'This alternate dam model provides another perspective on the Barrage’s design and operation. It highlights the importance of hydraulic engineering in maintaining water levels and preventing floods, while also showing how infrastructure can be adapted to suit Singapore’s compact urban environment.'
      },
      {
        id: 8,
        image: require('./img/Information/NEWater Treatment Process.jpg'),
        description: 'NEWater is high-grade reclaimed water produced through a rigorous three-step process: microfiltration removes suspended solids and bacteria, reverse osmosis filters out dissolved salts and contaminants, and ultraviolet disinfection eliminates any remaining pathogens. This advanced treatment ensures NEWater is safe for industrial use and even potable supply.'
      },
      {
        id: 9,
        image: require('./img/Information/our water story.jpg'),
        description: 'Singapore’s water story is one of innovation and resilience. Through an integrated urban water loop, the country collects every drop, reuses water endlessly, and desalinate seawater to meet its needs. Visitors can trace this journey through interactive exhibits that explain how technology and policy work together to secure water for future generations.'
      }
    ]
  },
  {
    title: 'Singapire Sustainable Gallery (SSG)',
    data: [
      {
        id: 10,
        image: require('./img/Information/SG Recycling Bins.jpg'),
        description: 'Proper recycling starts with knowing what can and cannot go into the blue bin. This exhibit explains how items like drink cans, plastic bottles, and glass jars are recyclable, while used tissues and electronic waste are not. Clear labeling and public education help reduce contamination and improve recycling rates across Singapore.'
      },
      {
        id: 11,
        image: require('./img/Information/Concrete Block at Stamford Cannal.jpg'),
        description: 'The Stamford Detention Tank and Diversion Canal project was designed to reduce flooding in Orchard Road, one of Singapore’s busiest shopping districts. By diverting stormwater and temporarily storing it underground, the system prevents overflow during heavy rain. Visitors can learn how urban infrastructure is engineered to adapt to climate challenges.'
      },
      {
        id: 12,
        image: require('./img/Information/every drop counts.jpg'),
        description: 'Water conservation is a shared responsibility. This display offers practical tips for saving water at home, in schools, industries, and outdoor spaces. From using water-efficient appliances to collecting rainwater for irrigation, every action contributes to Singapore’s goal of sustainable water use. A dripping tap alone can waste hundreds of liters weekly.'
      },
      {
        id: 13,
        image: require('./img/Information/Information of Source Pathway and Receptor.jpg'),
        description: 'Stormwater management in Singapore follows the Source-Pathway-Receptor approach. Source solutions like rain gardens slow runoff, pathway upgrades like deeper canals improve flow capacity, and receptor measures like flood barriers protect buildings. This layered strategy ensures that water is managed effectively from its origin to its final destination.'
      },
      {
        id: 14,
        image: require('./img/Information/model of green roof.jpg'),
        description: 'Green roofs are an example of source-level stormwater solutions. By absorbing rainwater and slowing runoff, they reduce the burden on drainage systems. This model shows how vegetation and soil layers are integrated into rooftops, contributing to both flood prevention and urban cooling.'
      },
      {
        id: 15,
        image: require('./img/Information/The Source-Pathway-Receptor  Approach.jpg'),
        description: 'This diagram illustrates how Singapore’s flood management system works in stages. Water is intercepted at the source, channeled through upgraded pathways, and finally blocked or redirected at receptors. Examples include detention tanks, water level sensors, and minimum platform levels—all designed to keep the city safe and dry.'
      }
    ]
  }
];

export {QUIZ_DATA, INFORMATION_DATA};