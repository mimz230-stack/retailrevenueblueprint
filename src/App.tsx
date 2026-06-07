
raw
Retail without the ick · JSX
import { useState, useMemo } from "react";
 
const BRAND = "Haus of M";
 
// ─── PLAYBOOK DATA ────────────────────────────────────────────────────────────
const CHAPTERS = [
  {
    id: 1,
    title: "Why retail belongs in your business",
    intro: "Retail is not a side hustle bolted onto your real work. It is a natural extension of what you already do every single day — which is care about your clients' results.",
    sections: [
      {
        heading: "The service income ceiling",
        body: "Your income from services is capped by time. You have a fixed number of hours, a fixed number of appointment slots, and a physical limit on how many clients you can see in a week. That ceiling is real and it does not move much no matter how good you get.\n\nRetail does not have that ceiling. A product you recommend at the end of a 90-minute appointment takes you 30 seconds to suggest. If the client buys it, that is income that costs you almost no extra time. You have already done the relationship-building. You already know their skin, their lashes, their brows, their habits. You are the most qualified person in their life to recommend what they use at home."
      },
      {
        heading: "You are already doing the work",
        body: "Think about every consultation you do. Every time you assess a client's skin condition, look at their lash retention, notice their brow gaps, or ask about their home routine — that is retail intelligence. You are already gathering the information. The only thing missing is translating that into a recommendation with a product attached.\n\nThe gap is not knowledge. The gap is the habit of making the recommendation out loud."
      },
      {
        heading: "Retail as client care, not sales",
        body: "The clients who use the right products at home get better results. Better retention. Healthier skin. Longer-lasting brows. When outcomes are better, clients stay longer, refer more, and trust you more deeply.\n\nWhen you frame retail that way — as an extension of the care you provide — it stops feeling like selling and starts feeling like finishing the job properly. You would not do a half-finished service. Sending a client home without the tools to maintain their results is doing exactly that."
      },
      {
        heading: "The numbers make the case",
        body: "If you see 20 clients a week and one in four buys a $35 retail product, that is $175 a week in retail income. That is $9,100 a year from one product recommended consistently. Not from raising prices. Not from taking on more clients. From recommending what you already believe in.\n\nThe calculator in this tool will show you your actual numbers. Use it. The difference between knowing retail is worthwhile and seeing your specific figures is the difference between vague intention and real action."
      }
    ]
  },
  {
    id: 2,
    title: "Pricing and profit margins",
    intro: "Retail pricing is not guesswork and it is not just doubling what you paid. It is understanding the difference between cost price, retail price, margin, and markup — and knowing which numbers actually tell you whether your retail is worth selling.",
    sections: [
      {
        heading: "Cost price vs retail price",
        body: "Your cost price is what you pay your supplier for one unit. Your retail price is what your client pays you. The difference between those two numbers is not all profit — before you get there, you need to account for shipping, restock fees, storage, and any transaction costs.\n\nOnce you have subtracted those costs from your gross profit, what remains is your net profit per product. That is the number that matters."
      },
      {
        heading: "Margin vs markup — and why it matters",
        body: "These two words get used interchangeably but they mean different things.\n\nMarkup is how much you increased the price above cost. If a product costs you $10 and you sell it for $30, your markup is 200%.\n\nMargin is the percentage of the retail price that is profit. That same $10 product sold for $30 has a 67% margin.\n\nWhy does the distinction matter? Because markup can make your pricing look more impressive than it is. A 200% markup sounds like a lot until you realise you are still giving away a third of every sale to costs. Margin tells you what you actually keep."
      },
      {
        heading: "Setting a retail price that holds",
        body: "A strong retail margin for beauty professionals is typically between 50% and 70%. Below 50% and the profit does not justify the floor space, the stock investment, and the mental energy of managing inventory. Above 70% is possible with consumables and lower-cost products.\n\nTo find a retail price that gives you a 60% margin: divide your cost price by 0.40. A product that costs you $12 needs to retail at $30 to sit at 60% margin.\n\nDo not set retail prices by looking at what someone else charges. Set them by knowing your costs, choosing your margin target, and working backwards."
      },
      {
        heading: "When to adjust pricing",
        body: "Review your retail pricing when your supplier increases their cost price. Many artists absorb cost increases without adjusting retail and quietly watch their margin erode over months.\n\nAlso review when your own business costs change — if you start paying for a new ordering platform, courier insurance, or storage, those costs belong in the calculation.\n\nPricing is not set-and-forget. It is a number you revisit every time your inputs change."
      }
    ]
  },
  {
    id: 3,
    title: "Choosing the right products to stock",
    intro: "Not every product you love belongs on your retail shelf. Stocking the right products means thinking about client need, product fit, margin, turnover rate, and how easily you can reorder when stock runs low.",
    sections: [
      {
        heading: "Start with client problems, not products you like",
        body: "The best retail products solve a problem your clients actually have. What do clients ask you about most between appointments? What do they do at home that undoes your work? What would make their results last longer or feel better?\n\nThose questions point directly at what to stock. A lash artist whose clients complain about itchiness has a case for a gentle lash cleanser. A brow artist whose clients lose definition between fills has a case for a brow serum or defining gel. Start with the problem. Then find the product."
      },
      {
        heading: "The three-product test",
        body: "Before committing to stocking a product long-term, run a three-product test. Buy a small amount — enough to sell to 8 to 12 clients — and track the results.\n\nNote: How many clients bought it when you recommended it? How many came back for more? Did it solve the problem you stocked it for? Were there any complaints or issues?\n\nIf a product passes the three-product test consistently, it earns a permanent place on your shelf. If clients are not repurchasing, it is a signal to reconsider."
      },
      {
        heading: "Depth over breadth",
        body: "A shelf with 20 different products is overwhelming for clients and expensive for you to manage. A curated selection of 4 to 8 products you genuinely believe in, understand well, and can explain confidently will outsell a wide range every time.\n\nWhen you know a product deeply — its ingredients, how it works, which clients it helps most, what it feels like — your recommendation carries conviction. Clients buy conviction. They do not buy variety."
      },
      {
        heading: "Turnover and reorder ease",
        body: "A product with a strong margin but slow turnover ties up cash. Factor in how quickly a product sells when deciding how much to stock. A product that moves 2 units a week needs a very different reorder strategy than one that moves 2 units a month.\n\nAlso consider: how easy is it to reorder? If your supplier regularly has supply issues, minimum order quantities that are hard to meet, or unreliable shipping times, that product creates stock management risk. Reliable reorder logistics are worth factoring into your stocking decisions."
      }
    ]
  },
  {
    id: 4,
    title: "How to recommend without feeling salesy",
    intro: "The discomfort most beauty professionals feel around retail comes from one thing: confusing a genuine recommendation with a sales pitch. They are not the same thing, and once you feel the difference, the discomfort mostly disappears.",
    sections: [
      {
        heading: "What makes a recommendation feel salesy",
        body: "A recommendation feels salesy when it is disconnected from the client's actual situation. When it sounds scripted. When it happens regardless of whether the product is relevant. When you lead with the product instead of the problem.\n\nClients are perceptive. They can feel when they are being upsold versus when someone who knows them is offering something genuinely useful. The difference is specificity. 'You should try this cleanser' is a pitch. 'I noticed your retention was shorter this time — your home cleansing routine could be the reason, and this is what I would use to fix it' is a recommendation."
      },
      {
        heading: "The observation-first approach",
        body: "Before you recommend anything, observe first. What did you notice during the appointment? What is the client telling you about their routine or their results? What problem exists that a product could solve?\n\nWhen your recommendation follows a genuine observation, it lands differently. You are not selling. You are continuing a conversation that already started. The product is the answer to a question that has already been asked."
      },
      {
        heading: "You do not have to close",
        body: "The pressure to close a sale is where the ick lives. Most beauty professionals do not want to be in a situation where they feel like they have to convince someone.\n\nYou do not have to. Your job is to make a clear recommendation and let the client decide. You are not a salesperson on commission. You are a professional with information the client does not have. Share it. Offer the product. Then let them choose.\n\nA simple 'Would you like me to add one today?' is not pushy. It is just asking. Most clients will say yes if the recommendation was relevant. Some will say no. Both are fine."
      },
      {
        heading: "Recommending as a habit, not an event",
        body: "The most effective retail artists do not treat retail as a separate moment in the appointment. It is woven into how they talk throughout the service. They mention products while they work. They explain what they are using and why. By the time the appointment ends, the recommendation feels like a natural continuation, not a bolt-on sales moment.\n\nBuilding that habit takes practice. Start by committing to mentioning one product per appointment, to every client, for two weeks. Track what happens. The discomfort fades faster than you think."
      }
    ]
  },
  {
    id: 5,
    title: "Scripts and client conversations",
    intro: "The right words at the right moment make retail feel effortless. These scripts are not templates to read aloud — they are starting points to adapt into your own voice.",
    sections: [
      {
        heading: "The during-service mention",
        body: "Mentioning a product while you work is the lowest-pressure moment in the appointment. You are not asking for a decision. You are just sharing information.\n\n'This is the cleanser I always recommend after this service. It is really gentle — it does not disturb the adhesive but keeps everything clean. I will leave one at the desk if you want to take one home.'\n\nNo pressure. No ask yet. Just information planted at a natural moment. The ask comes at checkout."
      },
      {
        heading: "The checkout recommendation",
        body: "The checkout is the right moment for the offer. The service is complete, the client is happy, and you have already done the groundwork.\n\n'Before you go — I mentioned the cleanser while we were working. I have one at the desk for you if you want it. It is [$X] and it will make a real difference to your retention between appointments.'\n\nThe word 'mentioned' reminds the client this is not a surprise. The price is stated clearly — do not hedge around it. The benefit is specific."
      },
      {
        heading: "The repurchase conversation",
        body: "For returning clients who have previously bought a product, the repurchase conversation is even easier.\n\n'You got the [product] last time — how are you finding it? ... Good, I thought it would work well for you. Are you getting low? I can add another one today so you do not run out.'\n\nNoticing what they bought previously and asking about it is one of the most powerful things you can do for client retention. It shows you pay attention. It makes the repurchase feel like service, not selling."
      },
      {
        heading: "Handling the 'I will think about it'",
        body: "'I will think about it' usually means one of three things: the price was a surprise, the relevance was not clear, or they genuinely need time.\n\nThe right response is not to push. It is: 'Of course — I will write down the name so you have it. If you want to order later or grab one next time, just let me know.'\n\nLeave the door open. Write the product name on a card or send a follow-up message. Many 'I will think about it' clients convert within a week."
      },
      {
        heading: "The first-time buyer introduction",
        body: "For a client who has never bought retail from you, the framing matters.\n\n'I do not push products, but I do recommend things I actually believe in. This one I would use myself — it is [what it does] and it takes [time/effort] to use. A lot of my clients have found it makes a difference. Would you like to try one?'\n\nThis framing positions you as selective, not sales-focused. It borrows social proof from other clients without being specific. And it invites rather than pressures."
      }
    ]
  },
  {
    id: 6,
    title: "Bundle and kit strategy",
    intro: "Bundles increase average transaction value without requiring you to sell more products individually. When built well, a bundle feels like a gift to the client — everything they need in one place, at a price that makes the decision easy.",
    sections: [
      {
        heading: "Why bundles work",
        body: "A client buying two products individually makes two purchasing decisions. A client buying a bundle makes one. Reducing the number of decisions a client has to make increases the likelihood of a purchase.\n\nBundles also create perceived value. A $75 bundle that would cost $90 individually feels like a smart choice. The client gets more, you sell more, and the interaction feels generous rather than transactional."
      },
      {
        heading: "What makes a good bundle",
        body: "A strong bundle has a clear theme that a client can understand instantly. Aftercare essentials. New client starter kit. Maintenance must-haves. Brow at-home kit.\n\nThe products inside should work together toward the same outcome. A bundle of random products at a discount is not a kit — it is a clearance shelf. A bundle of products that together solve one client problem is a service extension.\n\nKeep bundles to 2 to 4 products. More than that and the price point gets hard to justify, the packaging gets complicated, and the decision gets harder, not easier."
      },
      {
        heading: "Pricing a bundle without killing your margin",
        body: "A common mistake is discounting so aggressively that the bundle makes less than the individual products would have. The bundle discount should be enough to feel meaningful to the client — typically 10 to 20% — without making the bundle unprofitable.\n\nUse the Bundle tab in the calculator to work out the minimum bundle price that still leaves you with a healthy margin. The goal is that the client feels they got a deal and you feel the sale was worth making."
      },
      {
        heading: "Seasonal and limited bundles",
        body: "Seasonal bundles create urgency and a reason to communicate with existing clients. A pre-summer skin-prep kit, a winter hydration bundle, a back-to-school maintenance pack — these give you content, conversation starters, and sales without a discount strategy.\n\nLimited bundles also work well for new product launches. Bundle a new product with an established bestseller so the new product gets exposure without having to stand alone. Clients who trust the familiar product extend that trust to the new one."
      }
    ]
  },
  {
    id: 7,
    title: "Stock management and reordering",
    intro: "Running out of a product right when a client wants to buy it is one of the most avoidable revenue losses in a beauty business. Stock management is not glamorous, but a simple system will save you more money than you expect.",
    sections: [
      {
        heading: "The reorder point",
        body: "Your reorder point is the stock level at which you place a new order — not the point at which you have run out. The goal is to always have stock available to sell while your new order is in transit.\n\nTo calculate your reorder point: multiply your average weekly sales by the number of weeks your supplier takes to deliver. If you sell 4 units a week and your supplier takes 1.5 weeks to deliver, your reorder point is 6 units. When you hit 6 units on hand, you order.\n\nBuild in a small buffer for unexpected demand spikes or supplier delays. The reorder point is a safety net, not a cliff edge."
      },
      {
        heading: "How much to order",
        body: "Order enough to cover your average sales for the period until your next planned reorder, plus your safety buffer. If you order monthly and sell 4 units a week, you need approximately 17 units to cover 4 weeks plus a small buffer.\n\nAvoid over-ordering to hit a supplier's minimum order quantity if it means tying up cash in slow-moving stock. If a minimum order is larger than your realistic needs, either negotiate or find a supplier whose minimums match your scale."
      },
      {
        heading: "Tracking what you have",
        body: "You do not need specialist software to track stock. A simple spreadsheet with product name, units on hand, reorder point, and last order date is enough for most solo operators.\n\nUpdate it whenever you sell a product or receive a delivery. The ten seconds it takes to update a cell is worth far less than the cost of selling your last unit and not realising it for a week.\n\nIf you have a point-of-sale system, use its inventory tracking feature. Most modern POS systems can alert you when stock hits a threshold."
      },
      {
        heading: "Seasonal and event adjustments",
        body: "Your average weekly sales are not the same year-round. Before busy seasons — school holidays, wedding season, summer — increase your stock levels. Before slow periods, reduce your reorder quantities to avoid tying up cash in stock that sits on the shelf.\n\nIf you have a promotion, event, or launch coming up, estimate the demand spike and order ahead of it. Running out of a promoted product on day two of a campaign is demoralising and avoidable."
      }
    ]
  },
  {
    id: 8,
    title: "Displaying and presenting products",
    intro: "How a product looks on your shelf affects whether clients notice it, ask about it, and ultimately buy it. Display is not vanity — it is merchandising, and it does real work for your retail sales without you having to say a word.",
    sections: [
      {
        heading: "Visibility is everything",
        body: "Products that are hidden in a drawer, stacked behind your treatment bed, or sitting in a cardboard box do not get bought. If a client cannot see a product, it does not exist in their mind during the appointment.\n\nYour retail products should be visible from where clients sit during their service. Not necessarily front and centre, but within the natural sightline. A small, well-arranged display near your workstation or at your checkout creates constant passive exposure without you having to say anything."
      },
      {
        heading: "Less is more",
        body: "A crowded shelf communicates cheapness. A curated display of 4 to 6 products, each clearly visible, with space between them, communicates quality and intentionality.\n\nIf you stock more products than can be elegantly displayed, rotate them. Feature 4 to 6 at a time and swap them out seasonally or based on what you are recommending most heavily. Clients do not need to see everything — they need to see the right things."
      },
      {
        heading: "Labels, pricing, and information",
        body: "Every displayed product should have a visible price. Clients who have to ask for a price are less likely to buy — not because of the number, but because asking creates friction and mild embarrassment.\n\nA small card or printed label with the product name, key benefit, and price removes that friction entirely. Clients can self-inform while they wait. You can spend your appointment conversation on relevance and recommendation rather than basic product information."
      },
      {
        heading: "Testers and sensory experience",
        body: "For skincare, serums, and topical products, a tester dramatically increases conversion. When a client can smell, feel, or see a product's texture, the purchasing decision becomes sensory rather than abstract.\n\nTester hygiene matters. A dirty, well-used tester signals that hygiene standards are not a priority. Keep testers clean, replace them regularly, and display them in a way that feels intentional."
      }
    ]
  },
  {
    id: 9,
    title: "Handling objections",
    intro: "Objections are not rejections. They are questions with a negative surface. Most retail objections have simple, honest answers — and knowing those answers in advance means you are never caught off guard.",
    sections: [
      {
        heading: "'It is too expensive'",
        body: "This objection is almost always about perceived value, not absolute price. The client does not yet see why the product is worth that number.\n\nDo not discount. Reframe.\n\n'I get that — it is more than a drugstore product. The difference is [specific reason: ingredient quality, concentration, formulation for your service type]. For most of my clients, one bottle lasts about [time period], which works out to [cost per use]. When you think of it that way, it is actually [daily/weekly cost].'\n\nBreaking a price into cost-per-use is one of the most effective retail reframes. $45 for 3 months of daily use is $0.50 a day. Most clients can see that clearly once it is said."
      },
      {
        heading: "'I can get it cheaper online'",
        body: "Sometimes they can. Sometimes they are thinking of a different product. Sometimes what is online is counterfeit or diluted.\n\n'That is possible — there are a lot of products with similar names or packaging online. I stock this one specifically because [reason: it is the professional grade version / I know the supplier / I have tested it]. If you want to check it out and come back, that is fine. I just want to make sure you get the right thing.'\n\nYou are not arguing. You are adding information and leaving the decision with them. Confident professionals do not panic when clients mention online alternatives."
      },
      {
        heading: "'I already have something similar'",
        body: "'That is great — what are you using?' This response does two things: it shows genuine curiosity, and it gives you information to work with.\n\nOnce you know what they are using, you can either validate it ('That is a good one — keep using that'), or offer context ('That works well for [X] but this one is specifically formulated for [Y], which is what I noticed you need'). \n\nEither way, you have had a real conversation rather than a sales moment, and the client trusts you more for it."
      },
      {
        heading: "'Maybe next time'",
        body: "This is the softest version of a no, and it often means the recommendation was not quite specific enough or the timing felt slightly off.\n\nDo not push. Do write it down.\n\n'No problem at all — I will make a note so I remember next time. It genuinely would help with [specific thing you noticed].'\n\nThe note shows you mean it. Clients are often surprised when you remember a product conversation from a previous appointment. That memory is one of the most trust-building things you can do."
      }
    ]
  },
  {
    id: 10,
    title: "Tracking retail performance",
    intro: "If you are not tracking your retail performance, you are managing a guessing game. Simple tracking tells you which products are earning, which clients are buying, and where your opportunity is biggest.",
    sections: [
      {
        heading: "The numbers worth tracking",
        body: "You do not need a complicated system. Start with four numbers, reviewed monthly:\n\n1. Total retail revenue for the month\n2. Number of retail transactions\n3. Average retail spend per transaction\n4. Which products sold and how many units of each\n\nThese four numbers will show you your trend over time, your best-selling products, and whether your retail is growing, flat, or shrinking."
      },
      {
        heading: "Retail conversion rate",
        body: "Your retail conversion rate is the percentage of clients who buy a retail product in a given period. If you see 80 clients in a month and 20 of them buy retail, your conversion rate is 25%.\n\nFor solo beauty operators, a healthy conversion rate is typically between 20% and 40%. Below 20% suggests the recommendations are either not being made consistently or the product selection is not well-matched to clients. Above 40% is excellent and suggests strong recommendation habits and good product-client fit."
      },
      {
        heading: "Identifying your best retail clients",
        body: "Some clients will buy retail consistently. Others never will. Knowing which clients are your repeat retail buyers helps you prioritise your recommendation effort and build those relationships more intentionally.\n\nIt also shows you patterns. What do your repeat retail buyers have in common? Service type? How often they come in? How long they have been a client? Those patterns tell you where to focus."
      },
      {
        heading: "Using tracking to set goals",
        body: "Once you have a baseline, you can set realistic goals. A 5% improvement in conversion rate, an extra $200 in monthly retail revenue, one new product successfully introduced — these are measurable targets that retail tracking makes possible.\n\nWithout tracking, retail improvement is vague intention. With tracking, it is a practice. The data does not have to be perfect to be useful. A simple spreadsheet updated monthly is infinitely better than nothing."
      }
    ]
  },
  {
    id: 11,
    title: "Retail for lash artists",
    intro: "Lash artists have a natural retail advantage that most are not fully using. You have your clients in a reclined position for 60 to 120 minutes. You have their full attention. And you are working on something that requires specific homecare to maintain.",
    sections: [
      {
        heading: "The aftercare conversation",
        body: "Every lash appointment ends with aftercare instructions. Most lash artists give these verbally. The ones who convert well attach a product to the instructions.\n\n'You need to clean these every day with a lash-safe cleanser — not just water, an actual foaming cleanser that does not leave residue. This is the one I recommend. I have one here if you want it.'\n\nThe instruction creates the need. The recommendation fills it. The timing is perfect because the information is directly relevant to what just happened in the appointment."
      },
      {
        heading: "Retention as a retail argument",
        body: "Poor lash retention is one of the most common client complaints. And in many cases, it is directly linked to aftercare — specifically to clients using the wrong products at home, including oil-based cleansers, skincare that migrates onto the lash line, or no cleanser at all.\n\nWhen you can connect a retail product to a client's specific retention complaint, the recommendation stops being a sales pitch and becomes a solution. 'Your lashes are coming off early in the inner corners — that is almost always product contamination. Here is what I would use to fix it.'"
      },
      {
        heading: "Coating and conditioning products",
        body: "Lash serums, coating products, and conditioning treatments are a growing retail category. Clients who want to protect their natural lashes, improve their condition between sets, or extend the life of their extensions are a clear target market.\n\nThese products work well as standalone retail items and as bundle additions. A lash cleanser and a lash coating paired together as an aftercare kit is a simple, easy-to-explain bundle with a strong client benefit story."
      },
      {
        heading: "Tools and accessories",
        body: "Spoolies, cleansing brushes, silk pillowcases, and sleep masks are lower-cost accessories that are easy add-ons at checkout. They require almost no selling — you can simply mention them as 'things that make a difference' without any price pressure.\n\nThese accessories also work well in first-purchase situations for clients who are hesitant about a higher-priced product. A $12 cleansing brush is an easy yes that starts the retail relationship."
      }
    ]
  },
  {
    id: 12,
    title: "Retail for brow artists",
    intro: "Brow retail has a unique challenge: many clients do not think they need homecare products for brows. Your job is to gently reframe that — and show them what a difference the right products make between appointments.",
    sections: [
      {
        heading: "The maintenance gap",
        body: "Brows change between appointments. Growth patterns shift, gaps appear, and the shape clients love on day one starts to look different by week four. Retail products that help clients maintain definition, fill gaps, and support growth between appointments directly address this gap.\n\nWhen you frame a retail recommendation as helping clients extend the life of their results, it is not a sales pitch. It is a continuation of the service."
      },
      {
        heading: "Serums and growth support",
        body: "Brow growth serums are an easy retail recommendation for clients with sparse brows, patchy growth, or post-threading thinning. The key is being honest about timelines and results — overpromising kills trust and generates returns.\n\n'This is not a miracle product but it does support growth over time — most clients notice a difference after 8 to 12 weeks of consistent use. If you are trying to build your brows back, it is worth the investment.'\n\nHonesty about what a product can and cannot do is the most trust-building retail approach you have."
      },
      {
        heading: "Defining and styling products",
        body: "Brow gels, pencils, and defining creams are high-frequency repurchase products. Clients who use them regularly run out regularly. This makes them ideal for the repurchase conversation at subsequent appointments.\n\nIf you stock a brow product you genuinely use and love, wear it. Your brows are a daily advertisement. Clients who notice and ask are already half sold."
      },
      {
        heading: "Post-treatment soothing products",
        body: "After waxing, threading, or lamination, the skin around the brow area is sensitive. A gentle soothing serum or post-treatment balm is an easy retail add-on at the end of a service.\n\nThe recommendation writes itself: 'The skin around your brows might feel a little sensitive for a few hours — this will calm that down and help it recover faster. It is also good for redness anywhere on the face. Would you like to take one?'"
      }
    ]
  },
  {
    id: 13,
    title: "Retail for PMU artists",
    intro: "PMU retail sits at an interesting intersection — your clients have just made a significant investment in a permanent result, and the quality of their healing directly affects that result. That creates a clear, non-salesy rationale for every retail recommendation you make.",
    sections: [
      {
        heading: "Healing as a retail conversation",
        body: "PMU heals differently on different skin types and with different aftercare. Artists who hand clients a printed aftercare sheet and nothing else are leaving a retail conversation half-finished.\n\n'The way you look after this in the first two weeks will affect how it heals — and what it looks like in 6 weeks when you come back. These are the two products I recommend during healing: [product one] for the first few days, and [product two] from day 4 onwards. I have them here if you want them.'\n\nThis is not selling. This is completing the service."
      },
      {
        heading: "SPF as a long-term recommendation",
        body: "Sun exposure is the number one reason PMU fades. An SPF recommendation is one of the most genuinely useful things a PMU artist can make — and it is a repurchase product that clients will come back for.\n\nThe conversation is simple: 'Sun is the enemy of PMU. A high SPF applied over your brows or lips daily will keep the pigment looking fresh for longer. This one is reef-safe and cosmetically elegant — it does not look greasy. I stock it because I wear it myself.'"
      },
      {
        heading: "Touch-up and maintenance timing",
        body: "PMU clients return for touch-ups, and the window between initial appointment and touch-up is a retail opportunity. Recommend a gentle cleanser, a conditioning lip treatment, or a brow serum at the initial appointment and follow up at the touch-up to ask how they got on with it.\n\nThis creates continuity in the client relationship and signals that you are invested in their results beyond the appointment itself."
      },
      {
        heading: "Managing expectations with product honesty",
        body: "PMU clients are often highly invested in their results and highly attuned to your confidence level. Be specific about what a product does and what it does not do. Avoid over-promising.\n\nA product recommendation delivered with calm confidence — 'I have used this on post-PMU skin for two years and it heals cleaner' — carries more weight than any marketing claim. Your credibility is the product's best feature."
      }
    ]
  },
  {
    id: 14,
    title: "Client education and trust",
    intro: "Clients buy from people they trust. Trust in a retail context comes from the same place as trust in a service context: knowledge, consistency, and genuine interest in the client's outcome.",
    sections: [
      {
        heading: "Teaching while you work",
        body: "The appointment is your best education opportunity. While you work, you have a client who is physically present, engaged with their appearance, and — if they are wearing a mask or lying down — without the distraction of their phone.\n\nUse that time to talk about what you are using and why. Not as a pitch, but as a running commentary. 'This is the primer I use before I start — it helps everything sit better and last longer. I love it because [specific reason].'\n\nBy the time the appointment ends, the client has absorbed more product knowledge than any brochure could deliver."
      },
      {
        heading: "Social proof without pressure",
        body: "Mentioning that other clients use a product and find it helpful is one of the most effective retail tools you have — as long as it is honest.\n\n'A lot of my lash clients use this one — they say it makes a real difference to how their lashes feel between appointments.' This is social proof without names, pressure, or exaggeration. It is simple and effective."
      },
      {
        heading: "Being honest about what you do not stock",
        body: "Clients sometimes ask about products you do not carry. The honest answer is always more trust-building than a deflection.\n\n'I do not stock that one — I have not tried it personally. What I do have is [alternative], which I can vouch for because [specific reason].'\n\nThis positions you as selective and honest. Clients learn that when you recommend something, you mean it — because you will also tell them when you are not sure."
      },
      {
        heading: "Follow-up as a trust builder",
        body: "A simple follow-up message two weeks after a client buys a new product builds enormous trust. 'Hey — how are you finding the [product]? Any questions about how to use it?'\n\nThis shows you remember what they bought, you care about their experience, and you are available. Most clients have never had a beauty professional follow up on a retail purchase. That small gesture makes you memorable."
      }
    ]
  },
  {
    id: 15,
    title: "Online and DM retail",
    intro: "Your retail does not have to stay in the salon. Clients who buy from you in person are often willing to repurchase online — if the process is easy and the communication is clear.",
    sections: [
      {
        heading: "The repurchase DM",
        body: "The easiest online retail conversation is a repurchase follow-up for clients who have already bought from you.\n\n'Hey — just wanted to check in. You got the [product] about [timeframe] ago and I thought you might be getting low. I can sort out another one for you if you need it — just let me know and I will set one aside.'\n\nThis message works because it is personalised, relevant, and convenient. The client does not have to remember to ask — you have done the thinking for them."
      },
      {
        heading: "Instagram and content retail",
        body: "If you create content on social media, your retail products are content. Showing a product in use, explaining what it does, or documenting a client result that a product contributed to is organic retail content.\n\nYou do not have to create a sales reel. A 15-second clip of you applying a product during a service, with a caption explaining what it is and why you use it, is enough. The key is consistency — showing up with product content regularly builds familiarity, and familiarity builds purchase intent."
      },
      {
        heading: "Managing online orders",
        body: "If you take online or DM orders, the fulfilment process needs to be reliable. Clients who order and wait two weeks without communication will not order again.\n\nSet expectations upfront. 'I post orders on [day] each week — you should receive it by [timeframe].' Keep to that schedule. If there is a delay, communicate proactively.\n\nSmall details matter here: a handwritten note, branded packaging, or a sample of something new with an order creates an experience that drives repurchase."
      },
      {
        heading: "Staying within supplier agreements",
        body: "Before selling products online or outside of your physical space, check your supplier agreement. Some professional suppliers restrict where their products can be sold or require authorisation for online retail.\n\nSelling products in breach of a supplier agreement can result in being cut off from that supplier — a significant risk if the product is central to your retail offering. Know the rules before you build a channel around a product you do not have full rights to sell."
      }
    ]
  },
  {
    id: 16,
    title: "Retail and your business numbers",
    intro: "Retail should make your business stronger, not just bigger. That means understanding how retail income fits into your overall business picture — cash flow, tax, expenses, and financial goals.",
    sections: [
      {
        heading: "Retail income is taxable income",
        body: "Retail revenue is income. It is taxable in the same way your service income is taxable. This is not complicated, but it is worth stating clearly because some beauty professionals treat retail as 'extra' money without accounting for the tax on it.\n\nKeep retail income clearly recorded. If you use accounting software, give retail its own income category. At tax time, this makes reporting straightforward and avoids the unpleasant surprise of a tax bill on income you spent."
      },
      {
        heading: "Stock as a business asset",
        body: "The products sitting on your shelf are not expenses yet — they are assets. You paid for them, they have value, and they become an expense when you sell them (cost of goods sold).\n\nFor very small operations, this distinction may not matter much practically. But as your retail grows, understanding that stock is an asset helps you make smarter purchasing decisions and gives you a more accurate picture of your business's financial position."
      },
      {
        heading: "Cash flow and reorder timing",
        body: "Retail creates a cash flow pattern. You buy stock (cash out), hold it (stock), sell it (cash in). The gap between paying for stock and receiving revenue from it can create cash flow pressure if you over-order.\n\nAvoid tying up more cash in stock than you can comfortably afford to have sitting. A lean stock model — smaller orders, more frequent reorders — is often better for cash flow than bulk purchasing, even if the per-unit cost is slightly higher."
      },
      {
        heading: "When retail is not worth it",
        body: "Retail is not the right move for every product, every artist, or every business stage. If your margin is thin, your turnover is slow, your storage is limited, or the mental load of managing stock is costing you more than the income is worth, it is okay to scale back.\n\nBe honest with yourself about which products are genuinely earning and which are sitting on a shelf out of habit or supplier pressure. Retail should serve your business. If it does not, it is not serving you."
      }
    ]
  },
  {
    id: 17,
    title: "Building a retail routine",
    intro: "Consistency in retail comes from building it into your appointment routine rather than deciding in the moment whether to recommend. The moment you make it optional, it becomes irregular. The moment it becomes irregular, the results disappear.",
    sections: [
      {
        heading: "The appointment retail touchpoints",
        body: "There are four natural touchpoints in every appointment where retail fits without friction:\n\n1. During consultation — when you assess and observe, note what homecare could help\n2. During service — mention relevant products conversationally while you work\n3. At service end — make a clear recommendation tied to what you observed\n4. At checkout — offer the product, state the price, ask the simple question\n\nYou do not need to use all four touchpoints in every appointment. But having them as a mental framework means retail is never forgotten — it is just a question of which moment fits best."
      },
      {
        heading: "The one-product commitment",
        body: "If you are starting out or trying to rebuild the retail habit, commit to recommending one product, to every client, for 30 days. Not a different product each time. The same product you know best, delivered in the same confident way.\n\nAfter 30 days, review. How many clients did you recommend to? How many bought? How did it feel by the end of the month compared to day one? The answers will tell you whether to add a second product or refine your approach to the first."
      },
      {
        heading: "End-of-day retail review",
        body: "At the end of each working day, spend two minutes on retail. Did you recommend to everyone? Who bought? Who said no? What felt easy? What felt awkward?\n\nThis review does not need to be formal. It can be a mental check on the drive home. The goal is to stay conscious of retail as a practice, not let it slip into the background of a busy day."
      },
      {
        heading: "Celebrating retail wins",
        body: "Retail improvement is slow when you are only looking at monthly revenue. Track it week by week and notice the small wins — the first client who bought a product you were nervous to recommend, the first repurchase, the first bundle sale.\n\nThose moments matter. They build the confidence that makes the next recommendation easier. Retail is a skill, and skills improve with acknowledgement as much as with practice."
      }
    ]
  },
  {
    id: 18,
    title: "Your retail action plan",
    intro: "Everything in this playbook is useful only if it becomes action. This final chapter is about moving from reading to doing — with a clear, manageable plan you can start this week.",
    sections: [
      {
        heading: "This week: audit what you have",
        body: "Before you buy anything new or change anything, audit what you currently stock or have available to sell.\n\nFor each product: What is the cost price? What is the retail price? What is the margin? How many did you sell last month? Is the stock level healthy?\n\nUse the calculator to work out the actual profit on each product. You may find some products are earning more than you realised, and some are barely worth the shelf space. That knowledge is the foundation of everything else."
      },
      {
        heading: "This month: commit to one habit",
        body: "Choose one retail habit to build this month. Not three. Not a new display, a new product, a new script, and a new tracking spreadsheet. One thing.\n\nOptions: Recommend one product to every client. Set up a simple stock tracking sheet. Review your pricing margins. Build one bundle. Write and practice one script.\n\nOne habit, done consistently for a month, is worth more than five habits started and abandoned."
      },
      {
        heading: "Next quarter: measure and adjust",
        body: "At the end of 90 days, pull your retail numbers. How much retail revenue did you make? What was your conversion rate? Which products sold? What changed?\n\nCompare to where you started. If things improved, identify what drove it. If they did not, identify what got in the way. Then set one goal for the next 90 days.\n\nThis 90-day review cycle is the simplest effective system for improving retail performance without overcomplicating your business."
      },
      {
        heading: "The long game",
        body: "Retail done well is not a quick win. It is a compounding asset. Every client who becomes a retail buyer is a client who interacts with your business between appointments. Every repurchase is a touchpoint that keeps the relationship warm. Every product recommendation that works builds trust that pays dividends in referrals, retention, and loyalty.\n\nYou have the knowledge. You have the client relationships. You have the tools. The only thing left is to start — and then not stop."
      }
    ]
  }
];
 
// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("login"); // login | home | playbook | calculator
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");
 
  function handleLogin(e) {
    e.preventDefault();
    if (!loginData.email || !loginData.password) {
      setLoginError("Please enter your email and password.");
      return;
    }
    setLoginError("");
    setScreen("home");
  }
 
  if (screen === "login") return <LoginScreen loginData={loginData} setLoginData={setLoginData} loginError={loginError} onLogin={handleLogin} />;
  if (screen === "home") return <HomeScreen onNavigate={setScreen} />;
  if (screen === "playbook") return <PlaybookScreen onBack={() => setScreen("home")} />;
  if (screen === "calculator") return <CalculatorScreen onBack={() => setScreen("home")} />;
}
 
// ─── LOGIN ────────────────────────────────────────────────────────────────────
function LoginScreen({ loginData, setLoginData, loginError, onLogin }) {
  return (
    <div style={S.app}>
      <style>{css}</style>
      <div className="monogram">M</div>
      <div className="loginWrap">
        <div className="loginBox">
          <HausLogo />
          <p className="loginSub">Retail Without the Ick</p>
          <form onSubmit={onLogin} className="loginForm">
            <label className="loginField">
              <span>Email</span>
              <input type="email" value={loginData.email} onChange={e => setLoginData(p => ({ ...p, email: e.target.value }))} placeholder="you@example.com" />
            </label>
            <label className="loginField">
              <span>Password</span>
              <input type="password" value={loginData.password} onChange={e => setLoginData(p => ({ ...p, password: e.target.value }))} placeholder="••••••••" />
            </label>
            {loginError && <p className="loginError">{loginError}</p>}
            <button type="submit" className="loginBtn">Sign in</button>
          </form>
          <p className="loginFooter">Access is by purchase only. If you do not have an account, visit <span className="loginLink">hausoflash.co.nz</span> to purchase access.</p>
        </div>
      </div>
    </div>
  );
}
 
// ─── HOME ─────────────────────────────────────────────────────────────────────
function HomeScreen({ onNavigate }) {
  return (
    <div style={S.app}>
      <style>{css}</style>
      <div className="monogram">M</div>
      <main className="wrap">
        <header className="logoHeader">
          <HausLogo />
        </header>
        <div className="homeHero">
          <h1 className="homeTitle">Retail Without the Ick</h1>
          <p className="homeSub">A practical guide to retail sales for beauty professionals.</p>
        </div>
        <div className="homeCards">
          <div className="homeCard">
            <div className="homeCardTop">
              <div className="homeCardIcon">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="3" y="4" width="16" height="2" rx="1" fill="currentColor" opacity=".9"/><rect x="3" y="9" width="22" height="2" rx="1" fill="currentColor" opacity=".7"/><rect x="3" y="14" width="18" height="2" rx="1" fill="currentColor" opacity=".7"/><rect x="3" y="19" width="13" height="2" rx="1" fill="currentColor" opacity=".5"/></svg>
              </div>
              <div className="homeCardChapters">18 chapters</div>
            </div>
            <h2 className="homeCardTitle">The Playbook</h2>
            <p className="homeCardDesc">A complete retail education — from pricing and profit to scripts, objections, and building a routine that sticks. Read it once, return to it often.</p>
            <button className="homeCardBtn" onClick={() => onNavigate("playbook")}>
              Open Playbook <span className="btnArrow">→</span>
            </button>
          </div>
          <div className="homeCard">
            <div className="homeCardTop">
              <div className="homeCardIcon">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="3" y="18" width="4" height="7" rx="1" fill="currentColor" opacity=".5"/><rect x="9" y="13" width="4" height="12" rx="1" fill="currentColor" opacity=".7"/><rect x="15" y="8" width="4" height="17" rx="1" fill="currentColor" opacity=".85"/><rect x="21" y="3" width="4" height="22" rx="1" fill="currentColor" opacity=".95"/></svg>
              </div>
              <div className="homeCardChapters">5 tools</div>
            </div>
            <h2 className="homeCardTitle">The Calculator</h2>
            <p className="homeCardDesc">Work out your real profit, spot missed opportunity, build bundle prices, check stock levels, and generate scripts — all in one place.</p>
            <button className="homeCardBtn" onClick={() => onNavigate("calculator")}>
              Open Calculator <span className="btnArrow">→</span>
            </button>
          </div>
        </div>
        <footer className="footerBrand"><strong>{BRAND}</strong> © 2026. Licensed for personal business use only. Not for resale, redistribution, copying, or teaching as your own.</footer>
      </main>
    </div>
  );
}
 
// ─── PLAYBOOK ─────────────────────────────────────────────────────────────────
function PlaybookScreen({ onBack }) {
  const [activeChapter, setActiveChapter] = useState(0);
  const chapter = CHAPTERS[activeChapter];
 
  return (
    <div style={S.app}>
      <style>{css}</style>
      <div className="monogram">M</div>
      <main className="wrap">
        <header className="toolHeader">
          <button className="backBtn" onClick={onBack}>← Home</button>
          <HausLogo small />
          <div className="toolBadge">Playbook</div>
        </header>
 
        <div className="playbookLayout">
          {/* Sidebar */}
          <nav className="playbookNav">
            <p className="navLabel">18 Chapters</p>
            {CHAPTERS.map((ch, i) => (
              <button
                key={ch.id}
                className={`navItem${activeChapter === i ? " active" : ""}`}
                onClick={() => setActiveChapter(i)}
              >
                <span className="navNum">{String(ch.id).padStart(2, "0")}</span>
                <span className="navTitle">{ch.title}</span>
              </button>
            ))}
          </nav>
 
          {/* Content */}
          <article className="playbookContent" key={chapter.id}>
            <div className="chapterHeader">
              <span className="chapterNum">Chapter {String(chapter.id).padStart(2, "0")}</span>
              <h1 className="chapterTitle">{chapter.title}</h1>
              <p className="chapterIntro">{chapter.intro}</p>
            </div>
            {chapter.sections.map((sec, i) => (
              <div className="chapterSection" key={i}>
                <h2 className="sectionHeading">{sec.heading}</h2>
                {sec.body.split("\n\n").map((para, j) => (
                  <p className="sectionBody" key={j}>{para}</p>
                ))}
              </div>
            ))}
            <div className="chapterNav">
              {activeChapter > 0 && (
                <button className="chapterNavBtn" onClick={() => setActiveChapter(activeChapter - 1)}>
                  ← {CHAPTERS[activeChapter - 1].title}
                </button>
              )}
              {activeChapter < CHAPTERS.length - 1 && (
                <button className="chapterNavBtn next" onClick={() => setActiveChapter(activeChapter + 1)}>
                  {CHAPTERS[activeChapter + 1].title} →
                </button>
              )}
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
 
// ─── CALCULATOR ───────────────────────────────────────────────────────────────
function CalculatorScreen({ onBack }) {
  const [activeTab, setActiveTab] = useState("calculator");
  const [currency, setCurrency] = useState("NZD");
  const [product, setProduct] = useState({
    name: "Aftercare Cleanser", costPrice: 12, retailPrice: 30,
    averageUnitsSoldWeek: 8, reorderCost: 15, orderLastsWeeks: 4,
    clientsPerWeek: 25, currentBuyersPerWeek: 3, realisticBuyersPerWeek: 6,
    stockOnHand: 12, lowStockTrigger: 5, bundleDiscountPercent: 10, bundleItems: 2,
  });
  const [script, setScript] = useState({
    productName: "Aftercare Cleanser", serviceType: "your service or routine",
    clientConcern: "making home care easier and more consistent",
    situation: "aftercare", tone: "soft",
  });
 
  const money = (v) => {
    try {
      return new Intl.NumberFormat("en-NZ", { style: "currency", currency, maximumFractionDigits: 0 }).format(Number.isFinite(Number(v)) ? Number(v) : 0);
    } catch { return `$${Math.round(Number(v) || 0)}`; }
  };
  const n = (v) => Number(v) || 0;
  const ru = (v, step = 1) => Math.ceil((Number(v) || 0) / step) * step;
  const upd = (k, v) => setProduct(p => ({ ...p, [k]: v }));
 
  const R = useMemo(() => {
    const cost = n(product.costPrice), retail = n(product.retailPrice);
    const units = n(product.averageUnitsSoldWeek);
    const reorderWeekly = n(product.orderLastsWeeks) > 0 ? n(product.reorderCost) / n(product.orderLastsWeeks) : 0;
    const profit = retail - cost;
    const margin = retail > 0 ? (profit / retail) * 100 : 0;
    const markup = cost > 0 ? (profit / cost) * 100 : 0;
    const weeklyNet = profit * units - reorderWeekly;
    const cur = n(product.currentBuyersPerWeek), goal = n(product.realisticBuyersPerWeek);
    const extra = Math.max(0, goal - cur);
    const bundleTotal = retail * n(product.bundleItems);
    const bundleDiscount = bundleTotal * (n(product.bundleDiscountPercent) / 100);
    const bundlePrice = ru(bundleTotal - bundleDiscount, 1);
    const weeks = units > 0 ? n(product.stockOnHand) / units : 999;
    return {
      profit, margin, markup,
      weeklyNet, monthly: weeklyNet * 4.33, yearly: weeklyNet * 52,
      extra, missedWeekly: extra * profit, missedMonthly: extra * profit * 4.33,
      goalTooHigh: goal > n(product.clientsPerWeek),
      bundlePrice, bundleProfit: bundlePrice - cost * n(product.bundleItems),
      weeks, reorderNow: n(product.stockOnHand) <= n(product.lowStockTrigger) || weeks <= 1,
    };
  }, [product]);
 
  const scriptText = useMemo(() => {
    const pn = script.productName || "this product";
    const concern = script.clientConcern || "better results";
    const lines = {
      aftercare: { o: `I recommend ${pn} if you want help with ${concern}.`, r: "It gives you a simple way to look after things at home without overcomplicating it." },
      maintenance: { o: `${pn} is a good option if you want something simple to keep using at home.`, r: `It can help with ${concern} without making things feel complicated.` },
      problemSolver: { o: `Based on what you have mentioned, ${pn} could be a good option for ${concern}.`, r: "It gives you something practical to use instead of just hoping the issue sorts itself out." },
      upgrade: { o: `If you want to add a little extra support, ${pn} would be a helpful option.`, r: `It is not essential, but it can help with ${concern}.` },
      bundle: { o: `The easiest option would be the ${pn} bundle, especially if you want everything in one go.`, r: "It keeps things simple and can be easier than buying everything separately later." },
      refill: { o: `You may be getting close to needing another ${pn}.`, r: "Keeping it topped up means you do not run out right when you actually need it." },
      firstTime: { o: `If this is your first time using something for ${concern}, ${pn} is an easy place to start.`, r: "It keeps things simple and gives you a clear next step." },
    };
    const s = lines[script.situation] || lines.aftercare;
    if (script.tone === "direct") return `Before you go, ${s.o}\n\n${s.r}\n\nWould you like me to add one today?`;
    if (script.tone === "educational") return `Just so you know, the way you use products at home can make a real difference too.\n\n${s.o}\n\n${s.r}\n\nWould you like me to pop one aside for you?`;
    if (script.tone === "premium") return `${s.o}\n\n${s.r}\n\nI can add one for you today if you would like to take it home.`;
    return `Hey lovely, ${s.o}\n\n${s.r}\n\nWould you like me to add one for you today?`;
  }, [script]);
 
  const TABS = [["calculator","Profit"],["opportunity","Opportunity"],["bundle","Bundle"],["stock","Stock"],["scripts","Scripts"]];
 
  return (
    <div style={S.app}>
      <style>{css}</style>
      <div className="monogram">M</div>
      <main className="wrap">
        <header className="toolHeader">
          <button className="backBtn" onClick={onBack}>← Home</button>
          <HausLogo small />
          <div className="toolBadge">Calculator</div>
        </header>
 
        <section className="calcHero gridTwo">
          <div className="panel heroPanel">
            <h1 className="calcTitle">Retail Profit Calculator</h1>
            <p className="lead">Work out what your retail products are actually making — and where your real opportunity is.</p>
            <div style={{marginTop:16}}>
              <SelectField label="Currency" value={currency} onChange={setCurrency} options={["NZD","AUD","USD","GBP"]} />
            </div>
          </div>
          <div className="panel resultHero">
            <p className="overline">Quick result</p>
            <h2 className="resultLabel">Monthly retail profit</h2>
            <p className="giant">{money(R.monthly)}</p>
            <p className="muted">Based on your average weekly sales, product cost, retail price, and restock fees.</p>
            <p className="disclaimer">This is a business education tool and does not replace personalised accounting or financial advice.</p>
          </div>
        </section>
 
        <nav className="tabs">
          {TABS.map(([id, label]) => (
            <button key={id} className={activeTab === id ? "active" : ""} onClick={() => setActiveTab(id)}>{label}</button>
          ))}
        </nav>
 
        {activeTab === "calculator" && (
          <section className="gridTwo">
            <div className="panel">
              <h2>Product details</h2>
              <p className="sectionHint">Enter one product at a time. Repeat for each product you stock.</p>
              <TextField label="Product name" value={product.name} onChange={v => upd("name", v)} />
              <div className="fieldGrid two">
                <NumberField label="Product cost" note="What you pay your supplier per unit." value={product.costPrice} onChange={v => upd("costPrice", v)} />
                <NumberField label="Retail price" note="What your client pays per unit." value={product.retailPrice} onChange={v => upd("retailPrice", v)} />
                <NumberField label="Avg units sold per week" value={product.averageUnitsSoldWeek} onChange={v => upd("averageUnitsSoldWeek", v)} />
                <NumberField label="Shipping / restock fee per order" note="Any extra cost per order — courier, import, platform fees." value={product.reorderCost} onChange={v => upd("reorderCost", v)} />
                <NumberField label="Weeks one order lasts" note="How many weeks before you reorder." value={product.orderLastsWeeks} onChange={v => upd("orderLastsWeeks", v)} />
              </div>
            </div>
            <div className="panel resultPanel">
              <h2>{product.name}</h2>
              <Metric label="Profit per product" value={money(R.profit)} note="Retail price minus product cost." />
              <Metric label="Profit margin" value={`${ru(R.margin, 1)}%`} note="Percentage of the retail price that is profit." />
              <Metric label="Markup" value={`${ru(R.markup, 1)}%`} note="How much you increased the price above cost." />
              <Metric label="Weekly retail profit" value={money(R.weeklyNet)} note="After spreading restock fees across weeks." />
              <Metric label="Monthly retail profit" value={money(R.monthly)} />
              <Metric label="Yearly retail profit" value={money(R.yearly)} />
              <p className="callout">Retail is not being pushy when it supports the result. It is client education with a price tag.</p>
            </div>
          </section>
        )}
 
        {activeTab === "opportunity" && (
          <section className="gridTwo">
            <div className="panel">
              <h2>Opportunity checker</h2>
              <p className="muted">What could retail add if a few more clients bought each week?</p>
              <div className="fieldGrid two">
                <NumberField label="Clients per week" value={product.clientsPerWeek} onChange={v => upd("clientsPerWeek", v)} />
                <NumberField label="Current buyers per week" note="Clients who buy this product now." value={product.currentBuyersPerWeek} onChange={v => upd("currentBuyersPerWeek", v)} />
                <NumberField label="Realistic weekly goal" note="How many could realistically buy if you recommended more consistently." value={product.realisticBuyersPerWeek} onChange={v => upd("realisticBuyersPerWeek", v)} />
              </div>
            </div>
            <div className="panel resultHero">
              <p className="overline">Missed opportunity</p>
              <p className="giant">{money(R.missedMonthly)}</p>
              <h2 className="resultLabel">Potential extra monthly profit</h2>
              <Metric label="Extra sales per week" value={`${ru(R.extra, 1)} units`} />
              <Metric label="Extra weekly profit" value={money(R.missedWeekly)} />
              {R.goalTooHigh
                ? <p className="warning">⚠ Your realistic weekly goal is higher than your total clients per week. Bring the goal down so the estimate stays realistic.</p>
                : <p className="muted">Realistic weekly goal minus current buyers.</p>}
            </div>
          </section>
        )}
 
        {activeTab === "bundle" && (
          <section className="gridTwo">
            <div className="panel">
              <h2>Bundle price builder</h2>
              <p className="muted">For kits, value bundles, refills, pairings, and client support packs.</p>
              <div className="fieldGrid two">
                <NumberField label="Items in bundle" value={product.bundleItems} onChange={v => upd("bundleItems", v)} />
                <NumberField label="Bundle discount %" note="Keep this intentional so profit still makes sense." value={product.bundleDiscountPercent} onChange={v => upd("bundleDiscountPercent", v)} />
              </div>
            </div>
            <div className="panel resultPanel">
              <h2>Suggested bundle</h2>
              <Metric label="Suggested bundle price" value={money(R.bundlePrice)} note="Retail price after applying your bundle discount." />
              <Metric label="Estimated bundle profit" value={money(R.bundleProfit)} note="After subtracting the cost of all products in the bundle." />
              <p className="callout">A bundle should feel like value for the client without quietly mugging your profit in the alley.</p>
            </div>
          </section>
        )}
 
        {activeTab === "stock" && (
          <section className="gridTwo">
            <div className="panel">
              <h2>Reorder reminder</h2>
              <div className="fieldGrid two">
                <NumberField label="Stock on hand" note="Units currently available to sell." value={product.stockOnHand} onChange={v => upd("stockOnHand", v)} />
                <NumberField label="Low stock trigger" note="The number that tells you to reorder." value={product.lowStockTrigger} onChange={v => upd("lowStockTrigger", v)} />
                <NumberField label="Avg units sold per week" value={product.averageUnitsSoldWeek} onChange={v => upd("averageUnitsSoldWeek", v)} />
              </div>
            </div>
            <div className="panel resultHero">
              <p className="overline">Stock status</p>
              <h2 className="resultLabel">{R.reorderNow ? "Reorder soon" : "Stock is okay for now"}</h2>
              <p className="giant">{R.weeks > 99 ? "—" : `${ru(R.weeks, 0.1).toFixed(1)}w`}</p>
              <p className="muted">Estimated weeks of stock left at your current sales pace.</p>
              {R.reorderNow
                ? <p className="warning">⚠ You are close to your reorder point. Retail cannot make money if the stock is sitting in your supplier's warehouse.</p>
                : <p className="callout">You have breathing room — but keep an eye on it before your best-seller disappears.</p>}
            </div>
          </section>
        )}
 
        {activeTab === "scripts" && (
          <section className="gridTwo">
            <div className="panel">
              <h2>Retail sales script</h2>
              <TextField label="Product name" value={script.productName} onChange={v => setScript(p => ({ ...p, productName: v }))} />
              <TextField label="Service or context" note="Lash service, brow service, skin treatment, nail service, etc." value={script.serviceType} onChange={v => setScript(p => ({ ...p, serviceType: v }))} />
              <TextField label="Client benefit / concern" note="What the product helps with." value={script.clientConcern} onChange={v => setScript(p => ({ ...p, clientConcern: v }))} />
              <SelectField label="Retail situation" value={script.situation} onChange={v => setScript(p => ({ ...p, situation: v }))}
                options={["aftercare","maintenance","problemSolver","upgrade","bundle","refill","firstTime"]}
                labels={{aftercare:"Aftercare / homecare",maintenance:"Maintenance product",problemSolver:"Problem-solver",upgrade:"Retail upgrade",bundle:"Bundle / kit",refill:"Replenishment / refill",firstTime:"First-time recommendation"}} />
              <SelectField label="Tone" value={script.tone} onChange={v => setScript(p => ({ ...p, tone: v }))}
                options={["soft","direct","educational","premium"]}
                labels={{soft:"Soft",direct:"Direct",educational:"Educational",premium:"Premium"}} />
            </div>
            <div className="panel dark">
              <div className="split">
                <h2>Your script</h2>
                <button className="copyBtn" onClick={() => navigator.clipboard.writeText(scriptText).then(() => alert("Copied")).catch(() => alert("Copy failed — select and copy manually"))}>Copy</button>
              </div>
              <pre>{scriptText}</pre>
              <p className="muted">Choose the situation first, then adjust the product and benefit. Works for aftercare, skincare, brow, lash, nail, kits, refills, and upgrades.</p>
            </div>
          </section>
        )}
 
        <footer className="footerBrand"><strong>{BRAND}</strong> © 2026. Licensed for personal business use only. Not for resale, redistribution, copying, or teaching as your own.</footer>
      </main>
    </div>
  );
}
 
// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
function HausLogo({ small }) {
  return (
    <div className={small ? "hausLogo small" : "hausLogo"}>
      <div className="hausTop">HAUS</div>
      <div className="hausMiddle"><span /><em>OF</em><span /></div>
      <div className="hausBottom">M</div>
    </div>
  );
}
function Metric({ label, value, note }) {
  return (
    <div className="metric">
      <p>{label}</p><strong>{value}</strong>
      {note && <span className="metricNote">{note}</span>}
    </div>
  );
}
function NumberField({ label, value, onChange, note }) {
  return (
    <label className="field">
      <span>{label}</span>
      {note && <small>{note}</small>}
      <input type="number" value={value} onChange={e => onChange(Number(e.target.value) || 0)} />
    </label>
  );
}
function TextField({ label, value, onChange, note }) {
  return (
    <label className="field">
      <span>{label}</span>
      {note && <small>{note}</small>}
      <input type="text" value={value} onChange={e => onChange(e.target.value)} />
    </label>
  );
}
function SelectField({ label, value, onChange, options, labels = {} }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value} onChange={e => onChange(e.target.value)}>
        {options.map(o => <option key={o} value={o}>{labels[o] || o}</option>)}
      </select>
    </label>
  );
}
 
// ─── STYLES ───────────────────────────────────────────────────────────────────
const S = {
  app: { minHeight: "100vh", background: "#060504", color: "white", fontFamily: "Georgia, 'Times New Roman', serif", position: "relative", overflow: "hidden" }
};
 
const css = `
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body, #root { min-height: 100%; background: #060504; }
body { overflow-x: hidden; }
 
.monogram { position: fixed; top: 200px; right: 4vw; font-family: Georgia, serif; font-size: clamp(200px, 30vw, 440px); line-height: .8; color: rgba(255,255,255,.022); pointer-events: none; z-index: 0; user-select: none; font-weight: 700; }
 
/* ── Wrap ── */
.wrap { width: min(980px, calc(100% - 32px)); margin: 0 auto; padding: 14px 0 32px; position: relative; z-index: 1; }
 
/* ── Logo ── */
.hausLogo { text-align: center; color: #f0f0f0; line-height: 1; user-select: none; }
.hausTop { font-family: Georgia, serif; font-size: clamp(18px, 2.6vw, 34px); letter-spacing: .26em; margin-left: .26em; }
.hausMiddle { display: flex; align-items: center; justify-content: center; gap: 8px; margin: 3px 0 0; }
.hausMiddle span { display: block; width: 38px; height: 1px; background: rgba(255,255,255,.55); }
.hausMiddle em { font-family: Georgia, serif; font-style: normal; font-size: 9px; letter-spacing: .22em; color: rgba(255,255,255,.7); }
.hausBottom { font-family: Georgia, serif; font-size: clamp(30px, 4vw, 52px); letter-spacing: .04em; margin-top: 1px; }
.hausLogo.small .hausTop { font-size: 12px; letter-spacing: .24em; }
.hausLogo.small .hausMiddle span { width: 22px; }
.hausLogo.small .hausMiddle em { font-size: 7px; }
.hausLogo.small .hausBottom { font-size: 20px; }
 
/* ── Login ── */
.loginWrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px; }
.loginBox { width: 100%; max-width: 400px; background: rgba(255,255,255,.042); border: 1px solid rgba(255,255,255,.1); border-radius: 20px; padding: 36px 32px; backdrop-filter: blur(20px); }
.loginSub { text-align: center; font-family: Georgia, serif; font-size: 13px; color: rgba(255,255,255,.52); letter-spacing: .16em; margin-top: 14px; margin-bottom: 28px; font-style: italic; }
.loginForm { display: flex; flex-direction: column; gap: 18px; }
.loginField { display: flex; flex-direction: column; gap: 7px; font-family: Georgia, serif; }
.loginField span { font-size: 10px; text-transform: uppercase; letter-spacing: .18em; color: rgba(255,255,255,.6); }
.loginField input { background: rgba(0,0,0,.38); border: 1px solid rgba(255,255,255,.12); border-radius: 10px; padding: 12px 14px; color: white; font-size: 14px; outline: none; font-family: Georgia, serif; }
.loginField input:focus { border-color: rgba(255,255,255,.42); box-shadow: 0 0 0 3px rgba(255,255,255,.06); }
.loginError { color: rgba(255,180,180,.9); font-size: 12px; letter-spacing: .04em; }
.loginBtn { background: rgba(255,255,255,.9); color: #080808; border: none; border-radius: 10px; padding: 13px; font-family: Georgia, serif; font-size: 14px; letter-spacing: .1em; cursor: pointer; transition: background .15s; margin-top: 4px; }
.loginBtn:hover { background: #fff; }
.loginFooter { margin-top: 22px; font-size: 11px; color: rgba(255,255,255,.38); text-align: center; line-height: 1.6; letter-spacing: .03em; }
.loginLink { color: rgba(255,255,255,.6); text-decoration: underline; cursor: pointer; }
 
/* ── Home ── */
.logoHeader { display: flex; justify-content: center; padding: 10px 0 22px; }
.homeHero { text-align: center; margin-bottom: 36px; }
.homeTitle { font-family: Georgia, serif; font-size: clamp(28px, 4vw, 48px); font-weight: 400; letter-spacing: -.03em; color: #f4f4f4; margin-bottom: 12px; }
.homeSub { font-family: Georgia, serif; font-style: italic; font-size: clamp(13px, 1.6vw, 16px); color: rgba(255,255,255,.5); letter-spacing: .05em; }
.homeCards { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 32px; }
.homeCard { background: rgba(255,255,255,.038); border: 1px solid rgba(255,255,255,.1); border-radius: 20px; padding: 28px 26px 24px; display: flex; flex-direction: column; gap: 14px; transition: border-color .2s, background .2s; }
.homeCard:hover { border-color: rgba(255,255,255,.22); background: rgba(255,255,255,.055); }
.homeCardTop { display: flex; align-items: center; justify-content: space-between; }
.homeCardIcon { color: rgba(255,255,255,.55); }
.homeCardChapters { font-size: 10px; text-transform: uppercase; letter-spacing: .18em; color: rgba(255,255,255,.38); border: 1px solid rgba(255,255,255,.12); border-radius: 999px; padding: 4px 10px; }
.homeCardTitle { font-family: Georgia, serif; font-size: clamp(22px, 2.8vw, 30px); font-weight: 400; color: #f0f0f0; letter-spacing: -.02em; }
.homeCardDesc { font-size: 13px; color: rgba(255,255,255,.56); line-height: 1.7; font-family: Georgia, serif; font-style: italic; flex: 1; }
.homeCardBtn { background: rgba(255,255,255,.88); color: #080808; border: none; border-radius: 10px; padding: 13px 18px; font-family: Georgia, serif; font-size: 13px; letter-spacing: .06em; cursor: pointer; display: flex; align-items: center; gap: 8px; justify-content: space-between; transition: background .15s; margin-top: 4px; }
.homeCardBtn:hover { background: #fff; }
.btnArrow { font-size: 16px; }
 
/* ── Tool header ── */
.toolHeader { display: flex; align-items: center; justify-content: space-between; padding: 0 0 20px; border-bottom: 1px solid rgba(255,255,255,.08); margin-bottom: 20px; }
.backBtn { background: transparent; border: 1px solid rgba(255,255,255,.14); border-radius: 8px; color: rgba(255,255,255,.6); padding: 8px 14px; font-family: Georgia, serif; font-size: 12px; letter-spacing: .08em; cursor: pointer; transition: color .15s, border-color .15s; }
.backBtn:hover { color: white; border-color: rgba(255,255,255,.32); }
.toolBadge { font-size: 10px; text-transform: uppercase; letter-spacing: .2em; color: rgba(255,255,255,.4); border: 1px solid rgba(255,255,255,.1); border-radius: 999px; padding: 5px 12px; }
 
/* ── Playbook layout ── */
.playbookLayout { display: grid; grid-template-columns: 240px 1fr; gap: 20px; align-items: start; }
.playbookNav { position: sticky; top: 16px; background: rgba(0,0,0,.3); border: 1px solid rgba(255,255,255,.08); border-radius: 16px; padding: 16px 12px; max-height: calc(100vh - 80px); overflow-y: auto; }
.playbookNav::-webkit-scrollbar { width: 3px; }
.playbookNav::-webkit-scrollbar-track { background: transparent; }
.playbookNav::-webkit-scrollbar-thumb { background: rgba(255,255,255,.15); border-radius: 3px; }
.navLabel { font-size: 9px; text-transform: uppercase; letter-spacing: .22em; color: rgba(255,255,255,.3); padding: 0 8px 10px; border-bottom: 1px solid rgba(255,255,255,.07); margin-bottom: 8px; }
.navItem { width: 100%; display: flex; align-items: flex-start; gap: 8px; background: transparent; border: none; border-radius: 8px; padding: 8px; cursor: pointer; text-align: left; transition: background .14s; }
.navItem:hover { background: rgba(255,255,255,.06); }
.navItem.active { background: rgba(255,255,255,.1); }
.navNum { font-family: Georgia, serif; font-size: 10px; color: rgba(255,255,255,.3); min-width: 20px; margin-top: 1px; flex-shrink: 0; }
.navTitle { font-size: 11px; color: rgba(255,255,255,.58); line-height: 1.45; font-family: Georgia, serif; }
.navItem.active .navTitle { color: rgba(255,255,255,.92); }
.navItem.active .navNum { color: rgba(255,255,255,.55); }
 
/* ── Playbook content ── */
.playbookContent { background: rgba(255,255,255,.032); border: 1px solid rgba(255,255,255,.08); border-radius: 20px; padding: 36px 40px; }
.chapterHeader { margin-bottom: 36px; padding-bottom: 28px; border-bottom: 1px solid rgba(255,255,255,.08); }
.chapterNum { font-size: 10px; text-transform: uppercase; letter-spacing: .24em; color: rgba(255,255,255,.35); display: block; margin-bottom: 12px; }
.chapterTitle { font-family: Georgia, serif; font-size: clamp(22px, 3vw, 34px); font-weight: 400; letter-spacing: -.02em; color: #f0f0f0; line-height: 1.2; margin-bottom: 18px; }
.chapterIntro { font-family: Georgia, serif; font-size: 16px; line-height: 1.75; color: rgba(255,255,255,.68); font-style: italic; }
.chapterSection { margin-bottom: 32px; }
.sectionHeading { font-family: Georgia, serif; font-size: 17px; font-weight: 400; color: #e8e8e8; margin-bottom: 12px; letter-spacing: -.01em; }
.sectionBody { font-family: Georgia, serif; font-size: 14.5px; line-height: 1.82; color: rgba(255,255,255,.7); margin-bottom: 12px; }
.chapterNav { display: flex; justify-content: space-between; gap: 12px; margin-top: 36px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,.08); }
.chapterNavBtn { background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.1); border-radius: 10px; color: rgba(255,255,255,.65); padding: 10px 16px; font-family: Georgia, serif; font-size: 12px; cursor: pointer; transition: background .15s, color .15s; line-height: 1.5; text-align: left; max-width: 46%; }
.chapterNavBtn:hover { background: rgba(255,255,255,.1); color: white; }
.chapterNavBtn.next { text-align: right; margin-left: auto; }
 
/* ── Calculator hero ── */
.calcHero { margin-bottom: 16px; }
.calcTitle { font-family: Georgia, serif; font-size: clamp(26px, 3.5vw, 40px); font-weight: 400; letter-spacing: -.03em; color: #f0f0f0; margin-bottom: 0; }
 
/* ── Shared panel/result/grid ── */
.gridTwo { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; align-items: start; }
.panel { border: 1px solid rgba(255,255,255,.1); background: rgba(255,255,255,.038); border-radius: 18px; padding: 22px; }
.heroPanel { padding: 26px; }
.resultHero, .resultPanel { background: rgba(255,255,255,.055); }
.dark { background: rgba(0,0,0,.38); }
h2 { font-family: Georgia, serif; font-size: 12px; font-weight: 400; letter-spacing: .18em; text-transform: uppercase; color: rgba(255,255,255,.7); margin-bottom: 14px; }
.resultLabel { font-size: 13px; letter-spacing: .14em; color: rgba(255,255,255,.65); margin-bottom: 4px; }
.lead { font-family: Georgia, serif; font-style: italic; color: rgba(255,255,255,.6); font-size: 14px; line-height: 1.7; margin-top: 12px; }
.muted { font-family: Georgia, serif; font-size: 13px; color: rgba(255,255,255,.52); line-height: 1.65; }
.overline { font-size: 9px; text-transform: uppercase; letter-spacing: .3em; color: rgba(255,255,255,.42); margin-bottom: 6px; }
.giant { font-family: Georgia, serif; font-size: clamp(38px, 5vw, 62px); font-weight: 400; letter-spacing: -.05em; color: #ffffff; margin: 8px 0 14px; line-height: .92; }
.sectionHint, .disclaimer, .callout, .warning { border-radius: 12px; padding: 12px 14px; font-size: 12px; font-family: Georgia, serif; font-style: italic; line-height: 1.6; border: 1px solid rgba(255,255,255,.07); background: rgba(0,0,0,.28); color: rgba(255,255,255,.56); }
.sectionHint { margin-bottom: 16px; }
.warning { background: rgba(255,255,255,.07); color: rgba(255,255,255,.82); border-color: rgba(255,255,255,.18); font-style: normal; }
.callout { color: rgba(255,255,255,.62); }
 
/* ── Tabs ── */
.tabs { display: grid; grid-template-columns: repeat(5, 1fr); background: rgba(0,0,0,.32); border: 1px solid rgba(255,255,255,.1); border-radius: 12px; overflow: hidden; margin-bottom: 14px; }
.tabs button { border: none; border-right: 1px solid rgba(255,255,255,.07); padding: 12px 8px; background: transparent; color: rgba(255,255,255,.52); cursor: pointer; font-family: Georgia, serif; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; }
.tabs button:last-child { border-right: 0; }
.tabs button.active { background: rgba(255,255,255,.08); color: #fff; box-shadow: inset 0 -2px 0 rgba(255,255,255,.85); }
 
/* ── Fields ── */
.fieldGrid { display: grid; gap: 14px; margin-top: 14px; }
.fieldGrid.two { grid-template-columns: 1fr 1fr; }
.field { display: flex; flex-direction: column; gap: 7px; margin-bottom: 14px; }
.field span { font-size: 10px; text-transform: uppercase; letter-spacing: .16em; color: rgba(255,255,255,.65); font-family: Georgia, serif; }
.field small { font-size: 11px; color: rgba(255,255,255,.4); line-height: 1.5; font-family: Georgia, serif; margin-top: -2px; }
input, select { background: rgba(0,0,0,.36); border: 1px solid rgba(255,255,255,.12); border-radius: 10px; padding: 10px 12px; color: white; font-size: 13px; font-family: Georgia, serif; outline: none; width: 100%; }
input:focus, select:focus { border-color: rgba(255,255,255,.42); box-shadow: 0 0 0 3px rgba(255,255,255,.05); }
select option { color: #111; background: #fff; }
 
/* ── Metrics ── */
.metric { padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,.08); }
.metric:last-of-type { border-bottom: 0; }
.metric p { font-size: 10px; text-transform: uppercase; letter-spacing: .14em; color: rgba(255,255,255,.46); margin-bottom: 3px; font-family: Georgia, serif; }
.metric strong { font-family: Georgia, serif; font-size: 24px; font-weight: 400; color: #fff; letter-spacing: -.04em; }
.metricNote { display: block; margin-top: 5px; font-size: 11px; color: rgba(255,255,255,.42); font-family: Georgia, serif; font-style: italic; line-height: 1.5; }
 
/* ── Scripts ── */
.split { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
pre { white-space: pre-wrap; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.08); border-radius: 12px; padding: 16px; color: rgba(255,255,255,.78); font-family: Georgia, serif; font-size: 13px; line-height: 1.7; margin-bottom: 14px; }
.copyBtn { background: rgba(255,255,255,.88); color: #080808; border: none; border-radius: 999px; padding: 8px 16px; font-family: Georgia, serif; font-size: 12px; letter-spacing: .08em; cursor: pointer; }
.copyBtn:hover { background: #fff; }
 
/* ── Footer ── */
.footerBrand { margin-top: 28px; padding: 16px; border: 1px solid rgba(255,255,255,.08); border-radius: 14px; background: rgba(0,0,0,.3); color: rgba(255,255,255,.38); font-size: 11px; text-align: center; letter-spacing: .04em; font-family: Georgia, serif; }
 
/* ── Responsive ── */
@media (max-width: 860px) {
  .homeCards, .gridTwo { grid-template-columns: 1fr; }
  .playbookLayout { grid-template-columns: 1fr; }
  .playbookNav { position: static; max-height: none; overflow: visible; }
  .playbookContent { padding: 24px 20px; }
  .tabs { grid-template-columns: repeat(3, 1fr); }
  .tabs button:nth-child(3) { border-right: 0; }
  .fieldGrid.two { grid-template-columns: 1fr; }
  .chapterNavBtn { max-width: 100%; }
}
`;
