import { Award, ChevronDown, ChevronUp, FileText, TrendingUp } from "lucide-react";
import { useId, useState } from "react";
import jmpWriteup from '/assets/JMP Write-up.pdf';
import jmpDraft from '/assets/JMP_Draft.pdf';
import { useScrollReveal, useStaggerReveal } from '../hooks/useScrollReveal';

const workInProgress = [
  {
    title: 'Whose Stars Are They? Group-Specific Restaurant Rankings and the Limits of a Pooled Rating',
    coauthors: 'Limin Fang & Nitin Mehta',
    note: 'December 2026',
    abstract: 'Online ratings guide consumer choices and business demand. What does a pooled star conceal when customer groups evaluate the same businesses differently, and do readers use their separate evaluations when shown them? Using 32.6 million Google ratings by classified reviewers in twelve U.S. metropolitan areas, we compare in-group reviewers, whose inferred background matches the cuisine, with out-group reviewers from other classified categories. The two groups differ in two ways. First, in-group reviewers rate their own cuisine’s restaurants lower after accounting for general strictness: by 0.21 stars at Indian restaurants, against 0.02 at Italian restaurants, whose broad European-origin in-group comes from the white majority. Second, the groups rank restaurants differently: noise-adjusted rank correlations across metros are 0.69 for Chinese restaurants and 0.93 for Italian restaurants. Disagreement is greatest in food evaluations. Varying reviewer composition can reverse an ordering both groups share. Under the latent-rating model, 17.1 percent of eligible Chinese restaurants are in at least one such nearby pair, against 1.7 percent of Italian restaurants. At opposite-ordering pairs, the reconstructed pooled star matches the out-group at 61 percent of Chinese pairs and 73 percent of Indian pairs. Calibration can address composition-driven reversals under a common ordering; it cannot represent opposing orderings with one rating. In two randomized pilots, adding group ratings and counts raised stated choice of the restaurant with the higher in-group rating but lower overall star from 13 to 50 percent for Chinese restaurants and from 5 to 39 percent for Indian restaurants, among all respondents. A pooled star can conceal group evaluations that readers use when those evaluations are disclosed.',
    keywords: 'online reviews; rating aggregation; reviewer heterogeneity; ethnic minority consumers; group-specific rankings; authenticity; platform design.',
  },
  {
    title: 'Familiarity and Lower Ratings: Evidence from Restaurant Reviews',
    coauthors: 'Limin Fang & Chunhua Wu',
    note: 'Abstract for MASS 2027 (Academic Paper)',
    abstract: 'A star rating averages reviewers who may hold different standards, so its meaning depends on who writes the reviews. Diners who know a cuisine well choose it more often, so one might expect them to rate its restaurants higher. We test this with 32.6 million Google ratings of independent restaurants in twelve U.S. metropolitan areas. We infer each reviewer’s ethnic group from the name and compare in-group diners, whose group matches the restaurant’s cuisine, with other diners at the same restaurant. We find a penalty, not a premium. In-group diners rate lower at seven of eight cuisines, by up to 0.21 stars at Indian restaurants, after removing each group’s general strictness. The penalty follows familiarity rather than ethnicity: across 64 pairs of reviewer group and cuisine, groups that review a cuisine more often rate it lower, including cuisines that are not their own (correlation −0.78). Two further results suggest that familiar diners hold a higher standard, and that they hold it before they appear in our data. First, in several cuisines a reviewer’s ratings of a cuisine do not fall much as that reviewer reviews it more. Second, travelers from cities where a cuisine is more common rate the same out-of-town restaurant of that cuisine lower, by 0.03 stars for every ten percentage points of the cuisine’s share of home-city restaurants. This holds for out-group travelers too. A pooled rating therefore mixes different standards, and a restaurant’s stars depend on how familiar its reviewers are with its cuisine.',
  },
  {
    title: 'Language Choices and Cross Border Interactions: Pathways to a Lingua Franca.',
    coauthors: 'Keith Head & Thierry Mayer',
  },
];

const PaperActions = ({ abstract, keywords, children }) => {
  const [showAbstract, setShowAbstract] = useState(false);
  const abstractId = useId();

  return (
    <>
      <div className="flex flex-wrap items-center gap-3 justify-center sm:justify-start">
        {children}
        {abstract && (
          <button
            type="button"
            aria-expanded={showAbstract}
            aria-controls={abstractId}
            onClick={() => setShowAbstract((isOpen) => !isOpen)}
            className="text-primary-600 dark:text-primary-400 hover:text-primary-900 dark:hover:text-primary-300 font-medium transition-all duration-300 inline-flex items-center gap-2 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-primary-600 dark:after:bg-primary-400 after:transition-all after:duration-300 after:w-0 hover:after:w-full pb-1"
          >
            <span className="grid justify-items-center">
              <span className={`col-start-1 row-start-1 ${showAbstract ? 'invisible' : ''}`}>
                Show Abstract
              </span>
              <span className={`col-start-1 row-start-1 ${showAbstract ? '' : 'invisible'}`}>
                Hide Abstract
              </span>
            </span>
            {showAbstract ? <ChevronUp aria-hidden="true" className="w-4 h-4" /> : <ChevronDown aria-hidden="true" className="w-4 h-4" />}
          </button>
        )}
      </div>

      {abstract && (
        <div
          id={abstractId}
          aria-hidden={!showAbstract}
          className={`grid transition-all duration-300 ease-in-out ${
            showAbstract ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="mt-4 p-4 max-sm:px-1 text-left bg-gray-50/80 dark:bg-dark-800/60 backdrop-blur-sm rounded-lg border border-gray-200/50 dark:border-dark-600/30">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {abstract}
              </p>
              {keywords && (
                <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                  <span className="font-semibold">Keywords:</span> {keywords}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const Research = () => {
  const headerRef = useScrollReveal();
  const setCardRef = useStaggerReveal(2 + workInProgress.length);

  return (
    <div className="full-width-bg mesh-bg-1 pt-16 sm:pt-20">
      <div className="container-custom">
        <div ref={headerRef} className="reveal-fade-up text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-primary-100/80 dark:bg-primary-900/40 backdrop-blur-sm rounded-full icon-pulse">
              <FileText className="w-10 h-10 text-primary-600 dark:text-primary-400" />
            </div>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Research
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Exploring the intersection of industrial organization, spatial
            economics, and international trade
          </p>
        </div>

        <div className="space-y-12 max-sm:-mx-4">
          {/* Publications */}
          <div ref={setCardRef(0)} className="stagger-item glass-card p-8 max-sm:px-1">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-6">
              <div className="p-3 bg-green-100/80 dark:bg-green-900/30 backdrop-blur-sm rounded-full flex-shrink-0 self-center sm:self-start">
                <FileText className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  Environmental Regulations and International Trade: A
                  Quantitative Economic Analysis of World Pollution Emissions.
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-3">
                  With Yuwan Duan, Ting Ji, Yi Lu.{" "}
                  <span className="font-semibold">
                    Journal of Public Economics, 2021.
                  </span>
                </p>
                <a
                  href="https://www.sciencedirect.com/science/article/abs/pii/S0047272721001572?via%3Dihub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 dark:text-primary-400 hover:text-primary-900 dark:hover:text-primary-300 font-medium transition-all duration-300 inline-block relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-primary-600 dark:after:bg-primary-400 after:transition-all after:duration-300 after:w-0 hover:after:w-full pb-1"
                >
                  Link to Paper →
                </a>
              </div>
            </div>
          </div>

          {/* Job Market Paper */}
          <div ref={setCardRef(1)} className="stagger-item glass-card p-8 max-sm:px-1">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-6">
              <div className="p-3 bg-blue-100/80 dark:bg-blue-900/30 backdrop-blur-sm rounded-full flex-shrink-0 self-center sm:self-start">
                <Award className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  Are Highways Conduits or Barriers for Urban Travelers? A
                  Welfare Analysis using Smartphone Data.
                </h3>

                {/* Awards */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm justify-center sm:justify-start">
                    <Award className="w-4 h-4 text-yellow-500 dark:text-yellow-400" />
                    <span className="text-gray-700 dark:text-gray-300">
                      "Runner-up", Bank of Canada Graduate Student Paper Award,
                      2024
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm justify-center sm:justify-start">
                    <Award className="w-4 h-4 text-yellow-500 dark:text-yellow-400" />
                    <span className="text-gray-700 dark:text-gray-300">
                      "Honorable Mention", UEA North American Best Student Paper
                      Prize, 2024
                    </span>
                  </div>
                </div>

                <PaperActions abstract="This paper uses smartphone GPS data to study the impact of highways on intracity non-work travel within the Seattle MSA. Using a discrete choice framework, I show that destinations that are accessed by traveling on or across a highway are visited 17% less than other destinations, ceteris paribus. This effect is non-linear in travel distance and is especially significant for short trips by travelers in urbanized zones. I then quantify the welfare effects of two counterfactual scenarios with alternative highway systems using a quantitative urban model that incorporates non-work travel. I find that welfare increases by 10.2% if the urban highways are replaced with an underground system and by 9.0% if they are replaced with primary surface roads. For both exercises, residents in the urban core benefit from amenity improvements, albeit at the cost of reduced amenities in suburban zones.">
                  <a
                    href={jmpDraft}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 dark:text-primary-400 hover:text-primary-900 dark:hover:text-primary-300 font-medium transition-all duration-300 inline-block relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-primary-600 dark:after:bg-primary-400 after:transition-all after:duration-300 after:w-0 hover:after:w-full pb-1"
                  >
                    Link to Draft
                  </a>
                  <a
                    href={jmpWriteup}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 dark:text-primary-400 hover:text-primary-900 dark:hover:text-primary-300 font-medium transition-all duration-300 inline-block relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-primary-600 dark:after:bg-primary-400 after:transition-all after:duration-300 after:w-0 hover:after:w-full pb-1"
                  >
                    Non-technical Write-up
                  </a>
                </PaperActions>
              </div>
            </div>
          </div>

          {/* Work in Progress */}
          {workInProgress.map(({ title, coauthors, note, abstract, keywords }, index) => (
            <div key={title} ref={setCardRef(index + 2)} className="stagger-item glass-card p-8 max-sm:px-1">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="p-3 bg-purple-100/80 dark:bg-purple-900/30 backdrop-blur-sm rounded-full flex-shrink-0 self-center sm:self-start">
                  <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">
                    With {coauthors}
                    {note && <>{" · "}{note}</>}
                  </p>
                  <PaperActions abstract={abstract} keywords={keywords}>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100/80 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium backdrop-blur-sm">
                      <TrendingUp className="w-4 h-4" />
                      Work in Progress
                    </div>
                  </PaperActions>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Research;
