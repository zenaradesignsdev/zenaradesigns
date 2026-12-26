import { BlogPost } from '@/types';
import Link from 'next/link';
import { Fragment } from 'react';
import { ExternalLink } from '@/components/Blog/ExternalLink';

// Every source below was opened and checked against the text on 2026-12-26.
// These pages change often (OpenAI's help page no longer names Bing, for
// example), so re-check them before editing a claim or a quote.
const SOURCES = {
  pew: 'https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/',
  statcan: 'https://www150.statcan.gc.ca/pub/75-006-x/2026001/article/00007-eng.htm',
  googleAiGuide: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide',
  googleAiControl: 'https://support.google.com/webmasters/answer/16908024',
  googleExtended: 'https://developers.google.com/crawling/docs/google-extended',
  localRanking: 'https://support.google.com/business/answer/7091',
  scaledContent: 'https://developers.google.com/search/docs/essentials/spam-policies#scaled-content',
  incentivizedReviews: 'https://support.google.com/contributionpolicy/answer/16597558',
  chatgptSearch: 'https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt',
  chatgptAds: 'https://help.openai.com/en/articles/20001047-ads-and-privacy-controls-in-chatgpt',
  openaiCrawlers: 'https://developers.openai.com/api/docs/bots',
  cloudflareAi: 'https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/',
  localSearchTest: 'https://searchengineland.com/how-does-chatgpt-conduct-local-searches-454894',
  bingImport: 'https://blogs.bing.com/webmaster/2019/9/Import-sites-from-Search-Console-to-Bing-Webmaster-Tools/',
  bingPlaces: 'https://blogs.bing.com/search/2025/10/Introducing-the-New-Bing-Places-for-Business-Built-for-Business-Owners,-Powered-by-Research/',
};

// Plain text, because the same answers feed the FAQPage structured data.
const FAQS = [
  {
    question: 'Can I pay to be recommended by ChatGPT?',
    answer:
      'Not in the answer itself. ChatGPT shows ads to some users, but OpenAI says they are clearly labelled, kept separate, and do not influence the answers. Google’s AI Overviews draw on its normal search results. Be wary of anyone who says they can sell you a place in either.',
  },
  {
    question: 'Does my business need a website to show up in AI answers?',
    answer:
      'It helps a great deal. Your Google and Bing listings can get you mentioned, but your website is the one place where you control the full story: services, prices, areas and proof of your work.',
  },
  {
    question: 'How long does it take to start showing up?',
    answer:
      'Fixing a blocked crawler can take effect quickly: OpenAI says its search takes about 24 hours to adjust to a robots.txt change. Building reviews and local mentions takes months, the same as regular local SEO.',
  },
  {
    question: 'Is this different from regular SEO?',
    answer:
      'Mostly not. The foundations are the same: a clear website, an accurate Google Business Profile and real reviews. The differences are paying attention to Bing and checking that the right AI crawlers are allowed in.',
  },
];

const GetRecommendedByChatGptContent = () => {
  return (
    <div>
      <p>
        More people are skipping the list of blue links and asking for an answer instead. “Who’s a good physio
        near Markham who takes walk-ins?” goes into ChatGPT, or into Google, which now often replies with an AI
        summary at the top of the page. Either way, the person gets a short list of names, and many never scroll
        further.
      </p>
      <p>
        So the question we hear from owners is a fair one: how do I get my business on that list? The honest
        answer is that nobody can guarantee it, and anyone who promises a spot is guessing. But the companies
        behind these tools publish a fair amount about how they work, and most of what helps is work a small
        business can do itself.
      </p>

      <h2 id="the-short-answer">The Short Answer</h2>
      <p>AI assistants recommend businesses they can find, read and trust. In practice that means four things:</p>
      <ul>
        <li>Your website can be crawled by the bots these tools use.</li>
        <li>Your website is indexed by Bing as well as Google, because ChatGPT appears to lean on Bing.</li>
        <li>Your site states plain facts (services, prices, areas, hours) that an AI can quote.</li>
        <li>Other places on the web, especially reviews, back up what your site says.</li>
      </ul>
      <p>
        There is no special code or file that switches this on. It is mostly good local SEO, with a few extra
        steps many businesses have skipped.
      </p>

      <h2 id="why-this-matters-now">Why This Matters Now</h2>
      <p>
        Two studies explain the shift. The{' '}
        <ExternalLink href={SOURCES.pew}>Pew Research Center tracked the real browsing of 900 U.S. adults</ExternalLink>{' '}
        in March 2025, and 18% of their Google searches showed an AI summary. When one appeared, people clicked a
        regular result on 8% of visits, compared with 15% when there was no summary. Only 1% of visits led to a
        click on a link inside the summary itself.
      </p>
      <p>
        In Canada,{' '}
        <ExternalLink href={SOURCES.statcan}>Statistics Canada reported</ExternalLink> that the share of workers
        who had used generative AI tools such as ChatGPT or Gemini in their job rose from 17% in September 2024 to
        30% in July 2025. Those are the same people choosing a dentist, an accountant or a contractor on the
        weekend.
      </p>
      <p>
        The takeaway is not that Google is finished. It is that being one of the names inside the answer matters
        more than it used to, because fewer people click past it.
      </p>

      <h2 id="where-ai-answers-come-from">Where AI Answers Get Their Information</h2>
      <h3>Google’s AI Overviews and AI Mode</h3>
      <p>
        Google’s AI features are built on its normal search index. Its{' '}
        <ExternalLink href={SOURCES.googleAiGuide}>guide for site owners</ExternalLink> says a page has to be
        indexed and eligible to show a snippet in regular search to appear. It also says “there’s no special
        schema.org markup you need to add,” and that Google Search ignores llms.txt files.
      </p>
      <p>
        For local searches, the familiar rules still apply. Google bases{' '}
        <ExternalLink href={SOURCES.localRanking}>local results</ExternalLink> mainly on relevance, distance and
        how well known a business is, and says that “more reviews and positive ratings can help your business’s
        local ranking.”
      </p>
      <h3>ChatGPT</h3>
      <p>
        ChatGPT’s search works differently. OpenAI says it{' '}
        <ExternalLink href={SOURCES.chatgptSearch}>sometimes partners with other search providers</ExternalLink>{' '}
        and sends them a rewritten version of your question. It doesn’t say which one handles what, but the page
        points readers to Microsoft’s privacy statement, and Microsoft runs Bing.
      </p>
      <p>
        A <ExternalLink href={SOURCES.localSearchTest}>2025 test reported by Search Engine Land</ExternalLink>{' '}
        points the same way. For local questions, ChatGPT appeared to run a Bing search and read the top results,
        including business websites, review sites and local guides. The author ran only a few searches and got part
        of the explanation by asking ChatGPT itself, so treat it as a strong hint rather than a rulebook.
      </p>
      <p>
        What it does mean: if your website is invisible on Bing, it is probably harder for ChatGPT to find you, no
        matter how well you rank on Google.
      </p>

      <h2 id="step-1-let-the-bots-in">Step 1: Make Sure the Bots Are Allowed In</h2>
      <p>
        Hosting and security services can block AI crawlers, sometimes with a single switch.{' '}
        <ExternalLink href={SOURCES.cloudflareAi}>Cloudflare’s settings</ExternalLink>, for example, let a site
        block crawlers used for AI search, AI training or both. Many owners don’t know which way theirs is set. Ask
        whoever manages your site to check your robots.txt file and any bot-blocking settings for these:
      </p>
      <ul>
        <li>
          <strong>OAI-SearchBot.</strong> OpenAI’s{' '}
          <ExternalLink href={SOURCES.openaiCrawlers}>crawler documentation</ExternalLink> says sites that opt out
          of it “will not be shown in ChatGPT search answers, though can still appear as navigational links.” It is
          separate from GPTBot, which collects material for training. You can block training and still allow search.
        </li>
        <li>
          <strong>Google’s AI setting.</strong> Search Console has a{' '}
          <ExternalLink href={SOURCES.googleAiControl}>control that includes or excludes your site</ExternalLink>{' '}
          from AI Overviews and AI Mode. Sites are included by default, so just confirm nobody has switched it off.
        </li>
        <li>
          <strong>Google-Extended.</strong> You may see this name in your robots.txt file. Blocking it does not hurt
          you in regular Google results: Google says it{' '}
          <ExternalLink href={SOURCES.googleExtended}>doesn’t affect inclusion in Search and isn’t a ranking
          signal</ExternalLink>. It covers other Google AI products, such as Gemini.
        </li>
      </ul>
      <p>This is a quick check, and worth doing first: if the bots can’t get in, nothing else on this list helps.</p>

      <h2 id="step-2-get-on-bing">Step 2: Get on Bing, Not Just Google</h2>
      <p>Many small businesses set up a Google Business Profile years ago and never touched Bing. Two free steps fix that.</p>
      <ol>
        <li>
          <strong>Add your website to Bing Webmaster Tools.</strong> If you already use Google Search Console, Bing
          lets you <ExternalLink href={SOURCES.bingImport}>import your verified site</ExternalLink> in a few clicks.
          Then you can see whether Bing has actually indexed your pages. For ChatGPT, this is the one that matters
          most.
        </li>
        <li>
          <strong>Claim your Bing Places listing.</strong> It now lives at bing.com/forbusiness, and its{' '}
          <ExternalLink href={SOURCES.bingPlaces}>import from Google</ExternalLink> brings over your name, hours and
          contact details, so an accurate Google profile saves you most of the typing. The Search Engine Land test
          found that ChatGPT didn’t read these listings directly, but they put you in front of people who search on
          Bing.
        </li>
      </ol>

      <h2 id="step-3-plain-facts">Step 3: Put the Plain Facts on Your Own Website</h2>
      <p>
        An AI tool can only repeat what your site actually says. A page that says “We offer a range of solutions for
        your needs” gives it nothing. A page that says, for example, “We finish basements in Pickering, Ajax and
        Whitby, and most projects take six to eight weeks” gives it something to work with.
      </p>
      <p>Look at your service pages and check that each one answers, near the top:</p>
      <ul className="blog-checklist">
        <li>What exactly you do, in the words a customer would use.</li>
        <li>Where you do it, naming the towns or neighbourhoods.</li>
        <li>Roughly what it costs, or what affects the price.</li>
        <li>How to book, and how quickly you can usually start.</li>
      </ul>
      <p>
        You don’t need to write in a special way for AI, and Google says so in the same guide. Write for the customer.
        This is the advice we give for regular SEO in our{' '}
        <Link href="/blog/seo-guide-small-business-toronto">guide to local SEO for GTA small businesses</Link>, and it
        now does two jobs.
      </p>

      <h2 id="step-4-match-your-details">Step 4: Keep Your Details Identical Everywhere</h2>
      <p>
        If your website shows one phone number, Yelp shows another and an old directory still has your last address,
        an AI answer can easily repeat the wrong one. Search your business name and check that your name, address,
        phone number, hours and main services match across your website, Google Business Profile, Bing Places,
        Facebook, Yelp and any industry directories.
      </p>
      <p>If you changed locations or phone numbers in the last few years, this is usually where the mess is.</p>

      <h2 id="step-5-reviews-and-mentions">Step 5: Earn Reviews and Local Mentions the Honest Way</h2>
      <p>
        In the Search Engine Land test, ChatGPT cited review sites and local “best of” guides alongside business
        websites. Google says reviews can help local ranking. So reviews and mentions do double duty.
      </p>
      <ul>
        <li>Ask every customer for a Google review, right after the job, with a direct link.</li>
        <li>Reply to reviews, good and bad, briefly and politely.</li>
        <li>
          Do not offer discounts or gifts in exchange. Google’s{' '}
          <ExternalLink href={SOURCES.incentivizedReviews}>policy on incentivized reviews</ExternalLink> covers “a
          payment, discount, free goods or services, or any other benefit offered to the reviewer.”
        </li>
        <li>
          Look for local mentions you have earned but not claimed: a chamber of commerce listing, a supplier’s “where
          to buy” page, a community event you sponsored.
        </li>
      </ul>

      <h2 id="what-to-skip">What to Skip</h2>
      <p>Plenty of things are being sold for AI search without evidence behind them.</p>
      <ul>
        <li>
          <strong>llms.txt files.</strong> Google says Search ignores them. Having one does no harm (we have one), but
          it is not a ranking lever.
        </li>
        <li>
          <strong>“AI schema” packages.</strong> Google says no special markup is needed for its AI features. Normal
          structured data for your business is still worth having.
        </li>
        <li>
          <strong>Guaranteed AI placement.</strong> Nobody can sell you a guaranteed spot in the regular, unpaid
          answers.
        </li>
        <li>
          <strong>Pages of AI-written filler.</strong> Google’s spam policies cover{' '}
          <ExternalLink href={SOURCES.scaledContent}>mass-produced pages that add no value</ExternalLink>. One useful
          page beats twenty near-copies with the town name swapped.
        </li>
      </ul>

      <h2 id="check-where-you-stand">How to Check Where You Stand</h2>
      <p>
        Open ChatGPT and ask the questions your customers would ask, in their words: “best family dentist in Ajax,”
        “who fixes furnaces in Oshawa on weekends.” Try three or four versions, and note who gets named and which
        websites are cited as sources. Then ask Google the same questions.
      </p>
      <p>
        Do this once a month and keep the results in a simple spreadsheet. It will not be scientific, since answers
        vary from one try to the next, but you will see trends. Two free reports help fill in the picture:
      </p>
      <ul>
        <li>
          <strong>Google Analytics:</strong> look for chatgpt.com in your referral traffic.
        </li>
        <li>
          <strong>Google Search Console:</strong> the Generative AI performance report shows how your site is doing in
          AI Overviews and AI Mode.
        </li>
      </ul>
      <p>
        If you are not sure your site is even being found, start with our{' '}
        <Link href="/blog/bad-website-costing-business-money">
          five free checks for a website that may be losing you customers
        </Link>
        .
      </p>

      <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>
      {FAQS.map(({ question, answer }) => (
        <Fragment key={question}>
          <h3>{question}</h3>
          <p>{answer}</p>
        </Fragment>
      ))}
      <p>
        More on those points: <ExternalLink href={SOURCES.chatgptAds}>how ads work in ChatGPT</ExternalLink>, and{' '}
        <Link href="/blog/website-vs-social-media-business">
          whether you need a website if you already have Instagram and a Google Business Profile
        </Link>
        .
      </p>

      <div className="blog-callout">
        <h3>Want to Know What ChatGPT Says About Your Business?</h3>
        <p>
          We run a free AI visibility check for GTA businesses. We ask ChatGPT, Google and other assistants the
          questions your customers ask, and send you who gets named. No guarantees, because nobody can honestly make
          them, just a clear picture of where you stand.
        </p>
        <p>
          See our <Link href="/services/geo">AI search service</Link>, our{' '}
          <Link href="/services/seo">local SEO service</Link>, or <Link href="/contact">get in touch</Link>.
        </p>
      </div>
    </div>
  );
};

export const getRecommendedByChatGptPost: BlogPost = {
  slug: 'get-business-recommended-by-chatgpt',
  title: 'How to Get Your Small Business Recommended by ChatGPT and Google’s AI Answers',
  seoTitle: 'How to Get Your Business Recommended by ChatGPT (2026)',
  description:
    'ChatGPT and Google’s AI answers now name local businesses. Here is what decides who gets mentioned, and what a GTA business can do about it this week.',
  author: 'Kavin Mural',
  publishedAt: new Date('2026-12-26'),
  tags: ['SEO', 'AI search', 'small business'],
  faqs: FAQS,
  content: GetRecommendedByChatGptContent,
};
