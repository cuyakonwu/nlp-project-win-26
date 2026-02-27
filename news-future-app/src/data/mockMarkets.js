export const mockMarkets = [
    {
        id: "mkt-1",
        question: "Will SpaceX land Starship on Mars by 2027?",
        outcomes: ["Yes", "No"],
        currentProb: 35, // Current market probability
        image: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&q=80&w=1000",
        category: "Science & Tech",
        baseContext: "SpaceX's Starship program has seen rapid iteration, but a crewless Mars landing by 2027 remains an ambitious target set by CEO Elon Musk.",
        articles: {
            low: {
                headline: "Analysis: SpaceX Mars 2027 Deadline Appears Increasingly Unlikely",
                tone: "Skeptical, Analytical",
                body: `Industry experts note that while SpaceX continues to make strides with its Starship launch vehicle, achieving a successful Mars landing by 2027 faces significant technical and regulatory hurdles. Prediction markets currently heavily discount the probability, reflecting a consensus that timeline slips are highly probable given the complexities of interplanetary logistics and current launch cycle pacing. "The engineering challenges are non-trivial," stated aerospace analyst Sarah Jenkins. "While technically possible, the current trajectory suggests a later date is far more realistic for a payload landing."`,
                author: "J. Mercer, Lead Science Correspondent"
            },
            medium: {
                headline: "SpaceX Mars Timeline Faces Critical Test Phase as 2027 Deadline Looms",
                tone: "Balanced, Observational",
                body: `As the 2027 target for a SpaceX Mars landing approaches, the spaceflight community remains divided. Recent successful orbital tests of the Starship vehicle have bolstered confidence in the underlying architecture, yet the immense logistical challenge of a Martian descent remains untested. Market indicators suggest a coin-toss scenario, reflecting both the company's track record of achieving the "impossible" and the unforgiving nature of deep space missions. Upcoming refueling demonstrations in low-Earth orbit are expected to be the deciding factor in whether the 2027 window remains viable.`,
                author: "A. Vance, Aerospace Reporter"
            },
            high: {
                headline: "SpaceX on Track for Historic 2027 Mars Landing Following Breakthrough Tests",
                tone: "Confident, Anticipatory",
                body: `Momentum is rapidly building toward a 2027 SpaceX Starship landing on Mars, with recent milestones signaling that the ambitious timeline is well within reach. Following a series of flawless orbital operations and rapid stage turnarounds, confidence in the mission architecture has surged. Forecasting markets now reflect a strong consensus that the vehicle will be ready for the upcoming launch window. If successful, the mission will mark a watershed moment in space exploration, paving the way for future crewed missions and validating the rapid-iteration engineering philosophy championed by the company.`,
                author: "E. Chen, Space Exploration Editor"
            }
        }
    },
    {
        id: "mkt-2",
        question: "Will the Federal Reserve cut interest rates in September?",
        outcomes: ["Yes", "No"],
        currentProb: 75,
        image: "https://images.unsplash.com/photo-1611974789855-9c8a0a7236a3?auto=format&fit=crop&q=80&w=1000",
        category: "Economy",
        baseContext: "Recent inflation data has cooled, prompting intense speculation regarding the Federal Open Market Committee's (FOMC) September policy decision.",
        articles: {
            low: {
                headline: "Fed Likely to Hold Rates Steady in September Amid Sticky Inflation Concerns",
                tone: "Cautious, Hawkish",
                body: `Despite some softening in headline figures, underlying economic indicators suggest the Federal Reserve will likely maintain current interest rates through the September FOMC meeting. Policymakers have repeatedly emphasized the need for sustained evidence that inflation is moving decisively toward the 2% target before initiating rate reductions. Financial markets are pricing in a prolonged plateau, with analysts arguing that premature cuts risk reigniting inflationary pressures in a tight labor market.`,
                author: "M. Torres, Economics Editor"
            },
            medium: {
                headline: "September Rate Cut Hangs in Balance as Fed Weighs Mixed Economic Signals",
                tone: "Uncertain, Measured",
                body: `The Federal Reserve faces a complex decision heading into September, with conflicting economic data clouding the path forward for interest rates. While recent inflation reports show moderation, robust consumer spending and resilient employment figures present a complicated picture for the FOMC. Market participants remain split on the outcome, positioning for both scenarios as they await upcoming labor and PCE data, which are expected to tip the scales just weeks before the policy meeting.`,
                author: "C. Reynolds, Financial Markets Analyst"
            },
            high: {
                headline: "Markets Signal High Confidence in September Fed Rate Cut",
                tone: "Decisive, Dovish",
                body: `A September interest rate cut by the Federal Reserve appears increasingly imminent as a consensus builds among financial markets and economic forecasters. Following a series of cool inflation prints and subtle shifts in labor market dynamics, the conditions for policy easing have largely been met. Forward guidance from central bank officials has subtly pivoted, and forecasting markets now heavily price in a 25-basis-point reduction, marking the beginning of a highly anticipated easing cycle to support continued economic expansion.`,
                author: "S. Patel, Chief Market Correspondent"
            }
        }
    }
];

export const getArticleForProbability = (market, probability) => {
    if (probability < 40) return market.articles.low;
    if (probability < 70) return market.articles.medium;
    return market.articles.high;
};
