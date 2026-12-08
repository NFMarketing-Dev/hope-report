'use client';

import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Minus, ArrowUpRight, ArrowDownRight, Target, Megaphone, Search, BarChart3, FileText, Swords, Lightbulb, ChevronDown, Phone, Info, Users, ClipboardList, Sparkles } from 'lucide-react';

// ============================================================================
// HOPE SURROGACY: MONTHLY MARKETING REPORT
// Built by Niche Finder Marketing
// ============================================================================
// Sections: organic social (Facebook + Instagram), website forms (GA4), Google Ads.
// TO ADD A MONTH: copy the newest entry in MONTHS, update every value, add its
// key to the front of MONTH_ORDER and set DEFAULT_MONTH to it. A KPI with
// prior: null renders without a comparison.
// ============================================================================

const CLIENT = { name: 'Hope Surrogacy', short: 'Hope', possessive: "Hope's" };

const BB = {
  blue:   '#1796AE',
  navy:   '#0f1d2a',
  green:  '#75B642',
  orange: '#F48C31',
  ink:    '#0f1d2a',
  bone:   '#faf8f3',
  rule:   '#e5e1d6',
  muted:  '#6b7280',
};

const LOGO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAIAAABt+uBvAAAGzklEQVR42u2cXWwUVRTHz7l3Zre73aWbUihQkEjl00ApH0psNJqAigkoJChiCjwRlfhkCDGKUkiMxvBCwgMPPgiEAEIiaAyigQRiMEhsLQqYUiBAq4TSdrf7NR/3Hh+Gr1RId5Z25i7OzaRPO7s3vznnf8+9599BIoJgPHiwAEEAKAAUAAoABYACQAGgAFAwAkBFDK2Ie6TL3Qki4hBNnwiAXE0FwN1cMNiLDXIECUkXe/oEUUEPAkFIGhOLJiIhcvvsCgmg5DUyssAYDPiYEUEKjFdjJAHgYi4uIogIEKE7azTsOtJtmDrigHdyxm5mjW0L5qyuq7UlaWzwEJEEZMbeNbL9OITjQHIgseWU7Q4tbNJmvwVSAONDqEGIiMgKERaGzhiyBEB26yrwk+6D2OtVjKDEJM9rQAgYAHpw9AD8nbpIQCUUR94BkiQB4OSVQ8fa9yCgJBEAus8Ia9H9f2zpSLYx5HLAped/CIgzzZb2juamrJVCRPVzzWtAkkRYi3b2Xdrz++cISMoHkQ+bVUF2LJQ43fHjTxd2MuSKi5E/u3lBdnm44tvz28/fOKU4Ix+PO5AxbVfL5p7cdYZc2VzzDRCR1Fk4mb+5s3mTkDapWmT7eWAmSUT1Yedu/Hrw3DaGTM0g8vlEUZAdDyeOtu8+fe0HNcXI/yNXIgprsb1nvuhMXVBQjBQABMQZN4TxVfPGvJ0BxapHJQ7tJcmIVn412bav9QvVqkdVuhpO9fjL1e+PXdyjlBgp1PaRJMpDFQfPbmvr+k2draxifTFERLazZVMy36XIwq8WICKp87Lu3PVdLZslCQKXba9HP4KcRNMr/rx+8rvz21VINBVbz4LsWDhxpG1HS+dR3wVb0d48EYW16O7Wz/7pu+xv9agqICDO9Lyd3dG80RQ58G8rq667Q5KIaLHLvee+PrMF/VvRlLa/ONXjz1cOnbh0wC8xUt0fJElG9WEHzm692N3qy6KmvoGKEBkA7Ghu6jO6GTKPxagEHGZEMsTLujKdu1s+JSAi6WX1WAwghujqurcbj4Au72aIjIBi4UTr9ROH//qSIZcemr5c218IIGPZadPSkQ04TY1hn2lZ8q5w2NLK2xmdhYtQXI2Hvzm3bURs3Jyal0jaiExFQBrD2dWVKcvWcOBA54i9hlVdHnH2oQBQGR01sbI+oseLWLYR0Zb2qauHp4x4OqZXKBdBTqpUlIX2L322iF/SGQeAhvFLGsYvefilzZWNztMIApcuV3J8Zv1k9/afIhLc8ayR9EiqiwHEHtZTh3gnIN3eeXcS/E7aqgVIEnWmcwUGEQIKoqpIKBbS700JItmV7eBMh+LXIyLEsDC0ArykHgFyXK69OXPhvmM9hlWYyxVvZo2t82evnD5B3Ha5OvJ8/NL+Y5f2xcOVQtrFhZLJYE1P32QeyZFkSqWYLcgSBAWsYkRgCeofbogA8OrUtVeS59u7WyN6XErhVnARQJAXW/ziCkV3F/4n74BI46FV9U0V4eFCWoxxBCziUrSSJpfX/VSaSRKV0VGNMz+ypQkK+8x824s5xxdTRs5bNOXtjJHkqAWA7s9owRONc8e+mDZ71GTk827e2Ygun7G+Zlht3s4wZAGg/oJNRBE9vqq+SechIYVqVnz/nxhDJknUVEx8Y/q6vJ1GxYJIidk4YjR37Mvza1eoJkaqPC5EJkkunrZ2atVTGSvFkAeA+osRAnDUGus/TpSNsIShSK4plPBOECUiI1fWb5AkQI1/plVMEZFJEpOq5rw29d2MmVQh0dSrO5BLEi/Uvjlv3CsZs9d3wVax7YPIiOj1GevGVUzK2Rl/40hJQIAAVKaVr5rVVMbLhLR8rB4VbRw62/3R8QnL69YbIuvB0WqJAbojRrPGzF9Q25g2fKselW49M2SS5KKp7zxZ/UzG8mdRU7w3jwjIkDXO3DA8MsoUee+rR9XNC4goSQ4rq1pZ/wncci5gAOg+1WPt8JlLp72XtVIenxmVxguWHMF+7vFlDY8t9rh6LJk3UDk2xWXT3x+fmJaz054JdukAAgSAEI+smrUxopXbXlWPpfQOM6d6rI6NX1H3gWnn1AXEEHnB7jA+qFWwI0Z1o59fOGl12uzlXL/7CqGCLtdzKcZhljatlFlQb15jmDItUw6mNdVZ1BZOXtPe15a5cAjNMLACvp9pYKRBWEMOSGfYUFOVMm2tMPNCMm/VxKIwmNULIjBEbKz7MN2Rleks52zgqTBG+RTGR90StMJ/LHgL3iBHkJNlhTbT8ZZVbijklICAyN13u9egIIIeoWU+ABQACgAFgAJAwQgABYACQAGgAFDJjH8B5pUNhw8yNAAAAAAASUVORK5CYII=';

const PLAIN_LABEL = { 'CTR': 'Click Rate', 'Avg. CPC': 'Cost per Click' };

const LEAD_TYPES = [
  { key: 'quiz',  label: 'Quiz Completions', desc: 'Finished the Surrogacy Myth Buster quiz and left an email', color: '#1796AE' },
  { key: 'forms', label: 'Interest Forms',   desc: 'Surrogate interest form submitted after an ad click',       color: '#75B642' },
];


// ============================================================================
// DATA
// ============================================================================

const MONTHS = {

  // ------------------------------------------------------------- NOVEMBER 2026
  'nov-2026': {
    label: 'November 2026',
    periodCurrent: 'November 1 to November 30, 2026',
    subtitle: 'Organic social, website forms and Google Ads for Hope Surrogacy, November 2026 compared with October. Facebook views more than doubled, real family moments were the top posts on both platforms, and the Google Ads quiz kept bringing in conversions.',

    execSummary: {
      wins: [
        'Facebook views more than doubled to <strong>10,474</strong>, and 8,058 of them came without any ads',
        'Google Ads brought <strong>7 conversions</strong>: 6 quiz completions and 1 interest form',
      ],
      watch: [
        'Search clicks cost more: <strong>$6.58</strong> on average, up from $3.74 in October',
        'Form leads can\'t be traced to their source yet, because <strong>the form runs on Orchid\'s site</strong>',
      ],
      nextFocus: [
        '<strong>Connect the form tracking</strong> so every form lead shows where it came from',
        '<strong>More real family moments</strong>, carousels and short video on social',
      ],
    },

    // ---------------- SOCIAL ----------------
    social: {
      period: 'November 1 to 30, 2026. Changes are Meta\'s own comparison with October.',
      facebook: [
        { label: 'Views',                current: 10474, prior: 3906, format: 'number', direction: 'up' },
        { label: 'Viewers',              current: 3597,  prior: 955,  format: 'number', direction: 'up' },
        { label: 'Interactions',         current: 132,   prior: 42,   format: 'number', direction: 'up' },
        { label: 'Link Clicks',          current: 49,    prior: 25,   format: 'number', direction: 'up' },
        { label: 'Page Visits',          current: 272,   prior: 286,  format: 'number', direction: 'up' },
        { label: 'New Follows',          current: 7,     prior: 1,    format: 'number', direction: 'up' },
      ],
      instagram: [
        { label: 'Views',                current: 3013,  prior: 1618, format: 'number', direction: 'up' },
        { label: 'Reach',                current: 597,   prior: 2714, format: 'number', direction: 'up' },
        { label: 'Interactions',         current: 70,    prior: 72,   format: 'number', direction: 'up' },
        { label: 'Link Clicks',          current: 4,     prior: 125,  format: 'number', direction: 'up' },
        { label: 'Profile Visits',       current: 73,    prior: 56,   format: 'number', direction: 'up' },
        { label: 'New Follows',          current: 6,     prior: 11,   format: 'number', direction: 'up' },
      ],
      kpiNote: 'Facebook now reports "viewers" in place of reach. Instagram reach and link clicks fell because October included paid ads that sent extra traffic; November\'s posts were almost all organic.',
      extras: [
        { label: 'Feed Posts',       value: '25',      sub: '12 on Instagram and 13 on Facebook, plus stories' },
        { label: 'Boosted Post',     value: '$36.48',  sub: 'Green Bay Get Together boost, Nov 13 to 17: 2,839 views' },
        { label: 'Video Watch Time', value: '7 min',   sub: 'Facebook only. No new videos went out in November' },
        { label: 'Facebook Views Without Ads', value: '8,058', sub: 'Up 139% from October' },
      ],
      // fb: views, interactions (reactions + comments + shares), linkClicks | ig: views, reach, interactions
      posts: [
        { date: 'Nov 3',  title: 'What happens on transfer day',      theme: 'Real families',    fb: { views: 2569, inter: 63, link: 16 }, ig: { views: 299, reach: 135, inter: 14, carousel: true } },
        { date: 'Nov 5',  title: 'Quiz: do you qualify?',             theme: 'Quiz and myths',   fb: { views: 831,  inter: 10, link: 8 },  ig: { views: 95,  reach: 55,  inter: 4 } },
        { date: 'Nov 10', title: 'Hope Works: Laura and Chad',        theme: 'Podcast stories',  fb: { views: 194,  inter: 2,  link: 0 },  ig: { views: 120, reach: 68,  inter: 6 } },
        { date: 'Nov 11', title: 'Veterans Day',                      theme: 'Holidays',         fb: { views: 104,  inter: 1,  link: 0 },  ig: { views: 59,  reach: 34,  inter: 1 } },
        { date: 'Nov 12', title: 'Myth or fact: given birth before',  theme: 'Quiz and myths',   fb: { views: 175,  inter: 1,  link: 1 },  ig: { views: 206, reach: 83,  inter: 7, carousel: true } },
        { date: 'Nov 13', title: 'Green Bay Get Together (boosted)',  theme: 'Events',           fb: { views: 3079, inter: 5,  link: 17 }, ig: null, boosted: true },
        { date: 'Nov 13', title: 'Green Bay Get Together',            theme: 'Events',           fb: { views: 258,  inter: 6,  link: 0 },  ig: { views: 99,  reach: 63,  inter: 6 } },
        { date: 'Nov 17', title: 'Hope Works: François and Jérôme',   theme: 'Podcast stories',  fb: { views: 190,  inter: 3,  link: 1 },  ig: { views: 159, reach: 94,  inter: 5 } },
        { date: 'Nov 19', title: 'The two-week wait',                 theme: 'Journey explainers', fb: { views: 256, inter: 6, link: 2 },  ig: { views: 90,  reach: 48,  inter: 4 } },
        { date: 'Nov 23', title: 'National Espresso Day',             theme: 'Holidays',         fb: { views: 78,   inter: 0,  link: 0 },  ig: { views: 59,  reach: 36,  inter: 1 } },
        { date: 'Nov 24', title: 'Birth announcement',                theme: 'Real families',    fb: { views: 619,  inter: 14, link: 0 },  ig: { views: 160, reach: 80,  inter: 6 } },
        { date: 'Nov 25', title: 'Hope Works: Margaret and Eric',     theme: 'Podcast stories',  fb: { views: 275,  inter: 4,  link: 3 },  ig: { views: 128, reach: 68,  inter: 2 } },
        { date: 'Nov 25', title: 'Thanksgiving thank you',            theme: 'Holidays',         fb: { views: 113,  inter: 5,  link: 0 },  ig: { views: 57,  reach: 35,  inter: 2 } },
      ],
      postsNote: 'Lifetime numbers for each feed post, as of December 8. The boosted Get Together post ran on Facebook only, and its bar is cut off so the other posts stay readable.',
      themes: [
        '<strong>Real family moments won on both platforms.</strong> The transfer day post was the top unpaid post on Facebook (2,569 views, 16 clicks to the blog) and on Instagram. The birth announcement was next on Facebook.',
        '<strong>Quiz and myth posts drive clicks.</strong> The quiz post reached 831 Facebook views and sent 8 people to the quiz. The myth or fact carousel was the #2 post on Instagram.',
        '<strong>Carousels beat single photos on Instagram</strong> by about 2.5 times: 253 views on average for the two carousels, 103 for the single photos.',
        '<strong>Holiday and national-day posts came last</strong> on both platforms (57 to 113 views). These are fine for staying present, but they don\'t grow reach.',
      ],
      themesNote: 'Average views per post by theme, not counting the boosted post. Most themes had only 1 to 3 posts this month, so read these as early signals.',
      seo: [
        { title: 'Instagram posts can show in Google', body: 'Instagram\'s search engine setting is on for Hope, so public posts and Reels can appear in Google results, not just inside the app.' },
        { title: 'The bio Google shows says "Madison"', body: 'Google shows Hope\'s Instagram profile as "a Madison based surrogacy agency." Naming Wisconsin, Minnesota, Illinois and Michigan in the bio would match how people search.' },
        { title: '62% of Instagram reach was new people', body: '366 of the 587 accounts Instagram reached did not follow Hope yet (Nov 10 to Dec 7, the window Meta shows for this split).' },
        { title: 'Captions can answer real searches', body: 'The ad search terms show the exact questions people type, like "what disqualifies a surrogate" and "age limit to be a surrogate." Posts that open with those questions can be found in Google and Instagram search.' },
        { title: 'Social sent 77 website visits', body: 'Google Analytics counted 77 visits from organic social in November, up from 59 in October.' },
      ],
    },

    // ---------------- WEBSITE ----------------
    website: {
      kpis: [
        { label: 'Forms Accepted',          current: 34,   prior: 14,   format: 'number', direction: 'up' },
        { label: 'Forms Rejected',          current: 6,    prior: null, noPrior: 'No October figure in this report', format: 'number', direction: 'down' },
        { label: 'Form Views',              current: 85,   prior: null, noPrior: 'No October figure in this report', format: 'number', direction: 'up' },
        { label: 'Visits From AI Assistants', current: 24, prior: 13,   format: 'number', direction: 'up' },
      ],
      kpiNote: 'Form counts come from Google Analytics events. "Accepted" means the applicant passed the form\'s screening questions. AI assistant visits came mostly from ChatGPT.',
      weekly: [
        { label: 'Nov 1 to 7',   accepted: 7,  rejected: 2 },
        { label: 'Nov 8 to 14',  accepted: 6,  rejected: 0 },
        { label: 'Nov 15 to 21', accepted: 13, rejected: 2 },
        { label: 'Nov 22 to 28', accepted: 4,  rejected: 0 },
        { label: 'Nov 29 to 30', accepted: 4,  rejected: 2 },
      ],
      channels: [
        { name: 'Direct',         c: 690, p: 463 },
        { name: 'Organic Search', c: 405, p: 433 },
        { name: 'Paid Search',    c: 206, p: 168 },
        { name: 'Display',        c: 91,  p: 136 },
        { name: 'Organic Social', c: 77,  p: 59 },
        { name: 'Referral',       c: 46,  p: 27 },
        { name: 'AI Assistants',  c: 24,  p: 13 },
        { name: 'Paid Social',    c: 0,   p: 125 },
        { name: 'Other',          c: 16,  p: 8 },
      ],
      channelsNote: 'October figures cover October 2 to 31. Paid Social dropped to 0 because the October ads did not run in November.',
      trackingNote: '<strong>Why so many visits say "Direct":</strong> the application form runs on Orchid\'s website, not hopesurrogacy.com. When someone opens the form, Google Analytics counts it as a brand new visit with no source, so it lands in "Direct." That also hides where form leads came from. We are setting up tracking that connects the two sites so form leads keep their real source.',
    },

    // ---------------- GOOGLE ADS ----------------
    channels: {
      title: 'Where the Ad Budget Went',
      subtitle: 'Google search results vs. ads on other websites',
      leadLabel: 'Conversions',
      items: [
        { name: 'Google Search',        spend: 1783.40, leads: 7, desc: '188 clicks at an 8.8% click rate. All 7 conversions came from here.' },
        { name: 'Other Websites (Display)', spend: 178.48, leads: 0, desc: '110 clicks and 27,792 of the 29,936 times the ads showed. No conversions.' },
      ],
      note: 'Google reports the two together. We split them using the search terms report, which only covers Google search.',
    },
    kpiTitle: 'Google Ads',
    kpiFootnote: 'The state campaigns launched October 12, so November is their first full month. Spend, clicks and conversions are not compared with October\'s partial month. Click rate, cost per click and impression share are.',
    kpis: {
      spend:       { current: 1961.88, prior: null, noPrior: 'Not compared (first full month)',  format: 'currency', label: 'Total Spend',  direction: 'neutral' },
      impressions: { current: 298,     prior: null, noPrior: 'Not compared (first full month)',  format: 'number',   label: 'Clicks',       direction: 'up' },
      ctr:         { current: 1.00,    prior: 1.15,  format: 'percent',  label: 'CTR',          direction: 'up' },
      cpc:         { current: 6.58,    prior: 3.74,  format: 'currency', label: 'Avg. CPC',     direction: 'down' },
      conversions: { current: 7,       prior: null, noPrior: 'Not compared (first full month)',  format: 'number',   label: 'Conversions',  direction: 'up' },
      cvr:         { current: 25.72,   prior: 42.23, format: 'percent',  label: 'Showed for (Impression Share)', direction: 'up' },
      costPerConv: { current: 280.27,  prior: null, noPrior: 'Not compared (first full month)',  format: 'currency', label: 'Cost per Conversion', direction: 'down' },
    },
    netResult: { value: '7 conversions', sub: '6 quiz completions, 1 interest form', note: 'Quiz completions need an email address, so each one is a contact Hope can follow up with.' },

    leadTypes: {
      byCampaign: [
        { name: 'Wisconsin', quiz: 2, forms: 1 },
        { name: 'Michigan',  quiz: 2, forms: 0 },
        { name: 'Illinois',  quiz: 1, forms: 0 },
        { name: 'Minnesota', quiz: 1, forms: 0 },
      ],
      note: 'Interest forms submitted on Orchid\'s site mostly don\'t reach Google Ads yet. The tracking fix in the plan below will change that.',
    },

    campaigns: [
      { name: 'Wisconsin', status: 'Running',  budget: '32.00',
        impressions: { c: 11031, p: null }, clicks: { c: 106, p: null }, ctr: { c: 0.96, p: null }, cpc: { c: 7.23, p: null },
        cost: { c: 765.99, p: null }, conv: { c: 3, p: null }, cpa: { c: 255.33, p: null }, cvr: { c: 2.83, p: null } },
      { name: 'Minnesota', status: 'Running',  budget: '16.50',
        impressions: { c: 9897, p: null },  clicks: { c: 87, p: null },  ctr: { c: 0.88, p: null }, cpc: { c: 5.86, p: null },
        cost: { c: 509.84, p: null }, conv: { c: 1, p: null }, cpa: { c: 509.84, p: null }, cvr: { c: 1.15, p: null } },
      { name: 'Illinois',  status: 'Running',  budget: '16.50',
        impressions: { c: 7644, p: null },  clicks: { c: 78, p: null },  ctr: { c: 1.02, p: null }, cpc: { c: 6.10, p: null },
        cost: { c: 475.52, p: null }, conv: { c: 1, p: null }, cpa: { c: 475.52, p: null }, cvr: { c: 1.28, p: null } },
      { name: 'Michigan',  status: 'Stopped mid-month (end date reached)', budget: '16.50',
        impressions: { c: 1364, p: null },  clicks: { c: 27, p: null },  ctr: { c: 1.98, p: null }, cpc: { c: 7.80, p: null },
        cost: { c: 210.54, p: null }, conv: { c: 2, p: null }, cpa: { c: 105.27, p: null }, cvr: { c: 7.41, p: null } },
    ],

    isByCampaign: [
      { name: 'Wisconsin', is: { c: '32.49%', p: null }, lostRank: { c: 55.63, p: null }, lostBudget: { c: 11.88, p: null }, bottleneck: 'rank',
        insight: 'The strongest state: 3 conversions, and budget was rarely the limit.' },
      { name: 'Minnesota', is: { c: '27.84%', p: null }, lostRank: { c: 53.28, p: null }, lostBudget: { c: 18.88, p: null }, bottleneck: 'rank',
        insight: 'Lots of ad views but only 1 conversion, at $510.' },
      { name: 'Illinois',  is: { c: '22.16%', p: null }, lostRank: { c: 53.47, p: null }, lostBudget: { c: 24.37, p: null }, bottleneck: 'rank',
        insight: 'Missed about a quarter of searches to budget and half to ad rank.' },
      { name: 'Michigan',  is: { c: '19.66%', p: null }, lostRank: { c: 30.76, p: null }, lostBudget: { c: 49.58, p: null }, bottleneck: 'budget',
        insight: 'Ran out of budget on half its searches before it stopped, yet had the lowest cost per conversion at $105.' },
    ],

    competitiveNote: 'Hope showed for 26% of the searches it was eligible for, down from 42% in October. Circle Surrogacy appeared in 46% of the same searches and ranked above Hope 55% of the time.',
    auctionInsights: [
      { domain: 'You (Hope Surrogacy)',     is: '25.72%', overlap: null,  posAbove: null,  topPage: 88.16, absTop: 26.29, isUs: true },
      { domain: 'circlesurrogacy.com',      is: '32.09%', overlap: 45.77, posAbove: 55.19, topPage: 90.40, absTop: 31.99, isUs: false },
      { domain: 'growinggenerations.com',   is: '29.24%', overlap: 31.87, posAbove: 49.46, topPage: 87.53, absTop: 16.22, isUs: false },
      { domain: 'physicianssurrogacy.com',  is: '21.67%', overlap: 26.29, posAbove: 41.62, topPage: 87.91, absTop: 21.16, isUs: false },
      { domain: 'samelovesurrogacy.com',    is: '14.87%', overlap: 22.09, posAbove: 47.66, topPage: 87.50, absTop: 28.45, isUs: false },
      { domain: 'americansurrogacy.com',    is: '13.40%', overlap: 18.17, posAbove: 76.89, topPage: 94.98, absTop: 63.67, isUs: false },
      { domain: 'hatch.us',                 is: '10.66%', overlap: 15.07, posAbove: 33.33, topPage: 80.90, absTop: 13.29, isUs: false },
      { domain: 'circlesurrogacy.net',      is: '<10%',   overlap: 12.32, posAbove: 67.60, topPage: 91.83, absTop: 40.47, isUs: false },
    ],

    topSearchTerms: [
      { term: 'surrogacy in wisconsin',                       campaign: 'Wisconsin', impr: 15, clicks: 3, cost: 80.39, conv: 0 },
      { term: 'how to become a surrogate mother in wisconsin', campaign: 'Wisconsin', impr: 1,  clicks: 1, cost: 62.63, conv: 0 },
      { term: 'surrogacy madison wi',                         campaign: 'Wisconsin', impr: 5,  clicks: 1, cost: 29.20, conv: 0 },
      { term: 'asrm guidelines for surrogacy',                campaign: 'Illinois',  impr: 2,  clicks: 1, cost: 23.75, conv: 0 },
      { term: 'surrogacy in illinois',                        campaign: 'Illinois',  impr: 10, clicks: 1, cost: 23.49, conv: 0 },
      { term: 'surrogacy clinics near me',                    campaign: 'Illinois',  impr: 2,  clicks: 1, cost: 23.16, conv: 0 },
      { term: 'surrogate age requirements',                   campaign: 'Illinois',  impr: 2,  clicks: 1, cost: 21.23, conv: 0 },
      { term: 'disqualifications for surrogacy',              campaign: 'Minnesota', impr: 5,  clicks: 3, cost: 20.04, conv: 1 },
      { term: 'age limit to be a surrogate',                  campaign: 'Wisconsin', impr: 4,  clicks: 1, cost: 19.29, conv: 0 },
      { term: 'can i become a surrogate',                     campaign: 'Minnesota', impr: 2,  clicks: 1, cost: 19.04, conv: 0 },
    ],
    hiddenTermsNote: 'Google hides some low-volume searches for privacy. In November those hidden searches made up $1,064 of the $1,783 spent on search, and 6 of the 7 conversions.',
    searchNoteTitle: 'Search quality',
    negativesNote: 'The searches are on target: nearly all are people asking about becoming a surrogate or whether they qualify (age, health history, pay). The issue is price, not relevance. Some single clicks cost $40 to $63.',

    topHeadlines: [
      { text: 'Thinking About Surrogacy?',      campaign: 'All states', impr: 9383, clicks: 32, ctr: 0.34, conv: 0,   cpa: 0 },
      { text: 'Work Directly With Our Team',    campaign: 'All states', impr: 7159, clicks: 38, ctr: 0.53, conv: 0,   cpa: 0 },
      { text: 'What Disqualifies a Surrogate?', campaign: 'All states', impr: 6427, clicks: 97, ctr: 1.51, conv: 6.5, cpa: 132.51 },
      { text: 'Test What You Know',             campaign: 'All states', impr: 5874, clicks: 19, ctr: 0.32, conv: 0,   cpa: 0 },
      { text: 'Surrogacy Myth Buster Quiz',     campaign: 'All states', impr: 4339, clicks: 22, ctr: 0.51, conv: 0,   cpa: 0 },
      { text: 'Surrogacy Questions, Answered',  campaign: 'All states', impr: 3273, clicks: 17, ctr: 0.52, conv: 0,   cpa: 0 },
      { text: 'Give the Gift of Family',        campaign: 'All states', impr: 2251, clicks: 11, ctr: 0.49, conv: 0,   cpa: 0 },
      { text: 'Take Our Free Quiz',             campaign: 'All states', impr: 2013, clicks: 13, ctr: 0.65, conv: 2,   cpa: 18.74 },
      { text: 'Know Your Surrogacy Facts',      campaign: 'All states', impr: 1956, clicks: 6,  ctr: 0.31, conv: 0,   cpa: 0 },
      { text: 'Only 5 Questions',               campaign: 'All states', impr: 1378, clicks: 44, ctr: 3.19, conv: 3,   cpa: 100.07 },
      { text: 'Common Surrogacy Myths',         campaign: 'All states', impr: 1362, clicks: 12, ctr: 0.88, conv: 1,   cpa: 57.86 },
      { text: 'From Hope Surrogacy',            campaign: 'All states', impr: 1351, clicks: 3,  ctr: 0.22, conv: 0,   cpa: 0 },
    ],
    topDescriptions: [
      { text: "There's a lot of misinformation about surrogacy. Test what you know in a few quick taps.",   campaign: 'All states', impr: 7611, ctr: 1.13, conv: 5,   cpa: 114.42 },
      { text: 'Think you know who can be a surrogate? Take our 5-question true or false quiz to find out.', campaign: 'All states', impr: 4257, ctr: 1.83, conv: 3.5, cpa: 191.76 },
      { text: 'Age, insurance, pay and more. Enter your email at the end to see the answers.',              campaign: 'All states', impr: 3340, ctr: 0.72, conv: 2,   cpa: 54.51 },
      { text: "Just looking for a little information? Take the first step and we'll be in touch!",          campaign: 'All states', impr: 2897, ctr: 1.21, conv: 0,   cpa: 0 },
      { text: 'Curious about being a surrogate in Minnesota? Start with our Surrogacy Myth Buster quiz.',  campaign: 'Minnesota',  impr: 2466, ctr: 0.28, conv: 0,   cpa: 0 },
      { text: 'Curious about being a surrogate in Wisconsin? Start with our Surrogacy Myth Buster quiz.',  campaign: 'Wisconsin',  impr: 1508, ctr: 0.33, conv: 0,   cpa: 0 },
    ],
    adCopyNote: 'Quiz messaging did the work. "What Disqualifies a Surrogate?" and "Only 5 Questions" were in the ads behind most conversions. Ad views here include the Display placements, which is why some click rates look low.',

    plan: {
      label: 'December Plan',
      changed: [
        'Kept the <strong>Tuesday and Thursday</strong> posting schedule on Facebook and Instagram, built around transfer day, quiz, myth and Hope Works stories.',
        'Found why form leads show up as "Direct" in Google Analytics: <strong>the form runs on Orchid\'s site</strong>, which Analytics treats as a separate visit.',
      ],
      next: [
        '<strong>Set up cross-domain tracking</strong> between hopesurrogacy.com and the Orchid form, so form leads keep their real source and count in Google Ads.',
        '<strong>Turn off Display placements</strong> in the state campaigns and keep the budget on Google search, where all 7 conversions came from.',
        '<strong>Post more of what worked:</strong> real family moments, carousels on Instagram, and short video.',
        '<strong>Open captions with the questions people search</strong>, taken straight from the ad search terms.',
      ],
      needFromYou: [
        'Share <strong>transfer and birth news</strong> as it happens (with the family\'s OK). These were the top posts in November.',
        'Send <strong>short phone videos or photos</strong> from events and the office. November had no video at all.',
        'Tell us how the <strong>Green Bay Get Together</strong> went and how many people came.',
      ],
    },
  },
};

const MONTH_ORDER = ['nov-2026'];
const DEFAULT_MONTH = 'nov-2026';

// ============================================================================
// HELPERS
// ============================================================================

const fmt = {
  currency: (v) => `$${Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
  number:   (v) => Number(v).toLocaleString('en-US'),
  percent:  (v) => `${Number(v).toFixed(2)}%`,
};
const formatVal = (v, type) => type === 'currency' ? fmt.currency(v) : type === 'percent' ? fmt.percent(v) : fmt.number(v);
const pctChange = (curr, prior) => prior ? ((curr - prior) / prior) * 100 : 0;

const trendStyle = (curr, prior, direction) => {
  const change = pctChange(curr, prior);
  const isUp = change > 0.5, isDown = change < -0.5, flat = !isUp && !isDown;
  let color = BB.muted, Icon = Minus;
  if (flat) { color = BB.muted; Icon = Minus; }
  else if (direction === 'neutral') { color = isUp ? BB.blue : BB.muted; Icon = isUp ? TrendingUp : TrendingDown; }
  else if (direction === 'up') { color = isUp ? BB.green : BB.orange; Icon = isUp ? TrendingUp : TrendingDown; }
  else if (direction === 'down') { color = isDown ? BB.green : BB.orange; Icon = isUp ? TrendingUp : TrendingDown; }
  return { color, Icon, change };
};

// ============================================================================
// COMPONENTS
// ============================================================================

const KpiCard = ({ kpi }) => {
  const hasPrior = kpi.prior !== null && kpi.prior !== undefined;
  const fromZero = hasPrior && kpi.prior === 0 && kpi.current > 0;
  const { color, Icon, change } = hasPrior ? trendStyle(kpi.current, kpi.prior, kpi.direction) : { color: BB.muted, Icon: Minus, change: 0 };
  const sign = change >= 0 ? '+' : '';
  const max = hasPrior ? Math.max(kpi.current, kpi.prior) : kpi.current;
  const currW = max > 0 ? (kpi.current / max) * 100 : 0;
  const priorW = hasPrior && max > 0 ? (kpi.prior / max) * 100 : 0;
  return (
    <div className="bg-white border border-[#e5e1d6] p-6 flex flex-col gap-4 hover:border-[#1796AE] transition-colors">
      <div className="flex items-start justify-between gap-x-3 gap-y-1 flex-wrap">
        <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#6b7280]">{PLAIN_LABEL[kpi.label] || kpi.label}</div>
        {hasPrior && (
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full whitespace-nowrap shrink-0" style={{ backgroundColor: `${fromZero ? BB.green : color}15`, color: fromZero ? BB.green : color }}>
            <Icon size={12} strokeWidth={2.5} />
            <span className="text-[11px] font-semibold tabular-nums">{fromZero ? 'from 0' : `${sign}${change.toFixed(1)}%`}</span>
          </div>
        )}
      </div>
      <div className="text-3xl font-bold text-[#0f1d2a] tabular-nums tracking-tight">{formatVal(kpi.current, kpi.format)}</div>
      {hasPrior && (
        <div className="space-y-2 mt-auto">
          <div className="flex items-center gap-3">
            <div className="text-[10px] uppercase tracking-wider text-[#1796AE] font-semibold w-12">This mo.</div>
            <div className="flex-1 h-1.5 bg-[#f5f1e6] rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${currW}%`, backgroundColor: BB.blue }} /></div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-[10px] uppercase tracking-wider text-[#6b7280] font-semibold w-12">Last mo.</div>
            <div className="flex-1 h-1.5 bg-[#f5f1e6] rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${priorW}%`, backgroundColor: '#c4bfb0' }} /></div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#6b7280] tabular-nums pt-1"><span>Last month: {formatVal(kpi.prior, kpi.format)}</span></div>
        </div>
      )}
      {!hasPrior && (
        <div className="mt-auto text-[11px] text-[#6b7280]">{kpi.noPrior || 'Not compared'}</div>
      )}
    </div>
  );
};

const SectionHeader = ({ icon: Icon, eyebrow, title, subtitle }) => (
  <div className="flex items-end justify-between gap-6 mb-6 pb-4 border-b border-[#e5e1d6]">
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-full bg-[#1796AE] flex items-center justify-center text-white shrink-0 mt-1"><Icon size={18} strokeWidth={2} /></div>
      <div>
        <div className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#1796AE] mb-1">{eyebrow}</div>
        <h2 className="text-2xl font-bold text-[#0f1d2a] tracking-tight leading-tight">{title}</h2>
        {subtitle && <p className="text-sm text-[#6b7280] mt-1">{subtitle}</p>}
      </div>
    </div>
  </div>
);

const Delta = ({ curr, prior, direction = 'up' }) => {
  if (prior === null || prior === undefined) return null;
  const change = pctChange(curr, prior);
  if (Math.abs(change) < 0.5) return <span className="text-[11px] text-[#6b7280] tabular-nums">—</span>;
  const isUp = change > 0;
  const isGood = (isUp && direction === 'up') || (!isUp && direction !== 'up');
  const color = direction === 'neutral' ? BB.muted : isGood ? BB.green : BB.orange;
  const Arrow = isUp ? ArrowUpRight : ArrowDownRight;
  return <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold tabular-nums" style={{ color }}><Arrow size={11} strokeWidth={2.5} />{Math.abs(change).toFixed(1)}%</span>;
};

const MatchTag = ({ type }) => {
  const colors = { Exact: { bg: '#1796AE15', fg: '#1796AE' }, Phrase: { bg: '#75B64215', fg: '#5a9034' }, Broad: { bg: '#F48C3115', fg: '#c46b1a' } };
  const c = colors[type] || colors.Broad;
  return <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider" style={{ backgroundColor: c.bg, color: c.fg }}>{type}</span>;
};

const HtmlList = ({ items }) => (
  <ul className="space-y-2 text-sm text-[#0f1d2a] leading-relaxed">
    {items.map((h, i) => <li key={i} dangerouslySetInnerHTML={{ __html: '• ' + h }} />)}
  </ul>
);

const LeadTypeBreakdown = ({ lt }) => {
  const totals = LEAD_TYPES.map(t => ({ ...t, n: lt.byCampaign.reduce((a, c) => a + (c[t.key] || 0), 0) }));
  const maxRow = Math.max(1, ...lt.byCampaign.map(c => LEAD_TYPES.reduce((a, t) => a + (c[t.key] || 0), 0)));
  return (
    <div>
      <div className={`grid grid-cols-1 ${LEAD_TYPES.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'} gap-4 mb-6`}>
        {totals.map(t => (
          <div key={t.key} className="bg-white border border-[#e5e1d6] p-6" style={{ borderTopWidth: 3, borderTopColor: t.color }}>
            <div className="text-[10px] uppercase tracking-[0.18em] font-semibold" style={{ color: t.color }}>{t.label}</div>
            <div className="text-4xl font-bold text-[#0f1d2a] tabular-nums tracking-tight mt-2">{t.n}</div>
            <div className="text-xs text-[#6b7280] mt-1">{t.desc}</div>
          </div>
        ))}
      </div>
      <div className="bg-white border border-[#e5e1d6] p-6">
        <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#0f1d2a] mb-4">Conversions by State and Type</div>
        <div className="space-y-4">
          {lt.byCampaign.map((c, i) => {
            const total = LEAD_TYPES.reduce((a, t) => a + (c[t.key] || 0), 0);
            return (
              <div key={i} className="grid grid-cols-[140px_1fr_40px] items-center gap-4">
                <div className="text-sm font-semibold text-[#0f1d2a]">{c.name}</div>
                <div className="h-8 bg-[#f5f1e6] rounded overflow-hidden flex" style={{ width: total ? `${(total / maxRow) * 100}%` : '100%' }}>
                  {total === 0 && <div className="flex items-center px-3 text-[11px] text-[#6b7280]">No leads</div>}
                  {LEAD_TYPES.map(t => c[t.key] > 0 && (
                    <div key={t.key} className="h-full flex items-center justify-center text-[11px] font-bold text-white" style={{ width: `${(c[t.key] / total) * 100}%`, backgroundColor: t.color }}>{c[t.key]}</div>
                  ))}
                </div>
                <div className="text-sm font-bold text-[#0f1d2a] tabular-nums text-right">{total}</div>
              </div>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-4 mt-5 pt-4 border-t border-[#f0ece1]">
          {LEAD_TYPES.map(t => <div key={t.key} className="flex items-center gap-1.5 text-xs text-[#6b7280]"><div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: t.color }} />{t.label}</div>)}
        </div>
      </div>
      {lt.note && <p className="text-xs text-[#6b7280] mt-3 italic leading-relaxed">{lt.note}</p>}
    </div>
  );
};

const Note = ({ children }) => (
  <div className="flex items-start gap-3 bg-[#1796AE]/5 border-l-4 border-[#1796AE] p-4 mb-4 text-sm text-[#0f1d2a] leading-relaxed">
    <Info size={16} className="text-[#1796AE] shrink-0 mt-0.5" /><div>{children}</div>
  </div>
);

const CAMPAIGN_COLORS = { 'Wisconsin': BB.blue, 'Minnesota': BB.green, 'Illinois': BB.orange, 'Michigan': '#7C5CBF', 'All states': BB.muted };

const CampaignTag = ({ name }) => {
  if (!name) return null;
  const color = CAMPAIGN_COLORS[name] || BB.navy;
  return <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider whitespace-nowrap" style={{ backgroundColor: `${color}15`, color }}>{name}</span>;
};

// ---- SEO MODULE (renders only when a month has an `seo` object) ----
const SeoSection = ({ seo, eyebrow }) => {
  const k = seo.kpis;
  const maxB = Math.max(1, ...seo.buckets.flatMap(b => [b.c, b.p ?? 0]));
  return (
    <section>
      <SectionHeader icon={Search} eyebrow={eyebrow} title={seo.title || 'Organic Search (SEO)'} subtitle={seo.scope} />
      {seo.note && <Note>{seo.note}</Note>}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <KpiCard kpi={{ ...k.impressions, format: 'number', label: 'Times Shown in Google', direction: 'up' }} />
        <KpiCard kpi={{ ...k.clicks,      format: 'number', label: 'Clicks from Google',   direction: 'up' }} />
        <KpiCard kpi={{ ...k.position,    format: 'number', label: 'Avg. Position',        direction: 'down' }} />
        <KpiCard kpi={{ ...k.queries,     format: 'number', label: k.queries.label || 'Searches Ranking', direction: 'up' }} />
        <KpiCard kpi={{ ...k.page12,      format: 'number', label: 'On Page 1 or 2',       direction: 'up' }} />
      </div>
      <p className="text-xs text-[#6b7280] mt-3 italic">{seo.period} Source: Google Search Console. Lower position is better (1 = top of Google).</p>

      <div className="bg-white border border-[#e5e1d6] p-6 mt-6">
        <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#0f1d2a] mb-1">Where the Searches Rank</div>
        <p className="text-xs text-[#6b7280] mb-5">Number of searches the {seo.unit || 'site'} shows up for, grouped by Google position. More in the left bars is better.</p>
        <div className="flex items-end gap-6 h-48">
          {seo.buckets.map((b, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
              <div className="flex items-end gap-1.5 w-full justify-center h-full">
                {b.p !== null && b.p !== undefined && <div className="w-1/3 rounded-t relative" style={{ height: `${(b.p / maxB) * 100}%`, backgroundColor: '#c4bfb0' }}><span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] text-[#6b7280] tabular-nums">{b.p}</span></div>}
                <div className="w-1/3 rounded-t relative" style={{ height: `${(b.c / maxB) * 100}%`, backgroundColor: BB.blue }}><span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-bold text-[#0f1d2a] tabular-nums">{b.c}</span></div>
              </div>
              <div className="text-[11px] font-semibold text-[#0f1d2a] tabular-nums">{b.label}</div>
            </div>
          ))}
        </div>
        <div className="flex gap-4 mt-4 pt-4 border-t border-[#f0ece1] text-xs text-[#6b7280]">
          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: BB.blue }} />This period</div>
          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: '#c4bfb0' }} />Previous period</div>
        </div>
      </div>

      {seo.gains?.length > 0 && (
      <div className="bg-white border border-[#e5e1d6] overflow-hidden mt-6">
        <div className="px-5 py-3 bg-[#faf8f3] border-b border-[#e5e1d6]"><div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#0f1d2a]">Biggest Ranking Gains</div></div>
        <table className="w-full text-sm">
          <thead className="bg-[#0f1d2a] text-white"><tr>
            <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">Search</th>
            {['Times Shown','Was','Now','Moved Up'].map(h => <th key={h} className="text-right px-3 py-3 font-semibold text-[11px] uppercase tracking-wider">{h}</th>)}
          </tr></thead>
          <tbody>{seo.gains.map((g, i) => (
            <tr key={i} className="border-t border-[#e5e1d6] hover:bg-[#faf8f3]">
              <td className="px-5 py-3 font-medium text-[#0f1d2a]">{g.query}</td>
              <td className="text-right px-3 py-3 tabular-nums">{fmt.number(g.impr)}</td>
              <td className="text-right px-3 py-3 tabular-nums text-[#6b7280]">{g.was.toFixed(1)}</td>
              <td className="text-right px-3 py-3 tabular-nums font-semibold">{g.now.toFixed(1)}</td>
              <td className="text-right px-3 py-3 tabular-nums font-semibold" style={{ color: BB.green }}>+{(g.was - g.now).toFixed(1)}</td>
            </tr>))}</tbody>
        </table>
      </div>)}

      {seo.headTerms?.length > 0 && (
      <div className="bg-white border border-[#e5e1d6] overflow-hidden mt-6">
        <div className="px-5 py-3 bg-[#faf8f3] border-b border-[#e5e1d6]"><div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#0f1d2a]">The Main Searches We're Targeting</div></div>
        <table className="w-full text-sm">
          <thead className="bg-[#0f1d2a] text-white"><tr>
            <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">Search</th>
            {['Times Shown','Before','Position','Before'].map((h, j) => <th key={j} className="text-right px-3 py-3 font-semibold text-[11px] uppercase tracking-wider">{h}</th>)}
          </tr></thead>
          <tbody>{seo.headTerms.map((t, i) => (
            <tr key={i} className="border-t border-[#e5e1d6] hover:bg-[#faf8f3]">
              <td className="px-5 py-3 font-medium text-[#0f1d2a]">{t.query}</td>
              <td className="text-right px-3 py-3 tabular-nums font-semibold">{fmt.number(t.impr)}</td>
              <td className="text-right px-3 py-3 tabular-nums text-[#6b7280]">{t.imprPrior ?? '—'}</td>
              <td className="text-right px-3 py-3 tabular-nums font-semibold">{t.pos.toFixed(1)}</td>
              <td className="text-right px-3 py-3 tabular-nums text-[#6b7280]">{t.posPrior != null ? t.posPrior.toFixed(1) : '—'}</td>
            </tr>))}</tbody>
        </table>
      </div>)}

      {seo.siteStats?.length > 0 && (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {seo.siteStats.map((st, i) => (
          <div key={i} className="bg-white border border-[#e5e1d6] p-5" style={{ borderTopWidth: 3, borderTopColor: BB.green }}>
            <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#6b7280]">{st.label}</div>
            <div className="flex items-baseline gap-3 mt-2"><div className="text-3xl font-bold text-[#0f1d2a] tabular-nums">{fmt.number(st.current)}</div><div className="text-sm text-[#6b7280] tabular-nums">from {fmt.number(st.prior)}</div></div>
            {st.foot && <div className="text-[11px] text-[#6b7280] mt-1">{st.foot}</div>}
          </div>
        ))}
      </div>)}

      {seo.topPages?.length > 0 && (
      <div className="bg-white border border-[#e5e1d6] p-6 mt-6">
        <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#0f1d2a] mb-1">Pages Getting More Clicks from Google</div>
        <p className="text-xs text-[#6b7280] mb-4">Clicks this month (blue) vs. last month (gray), whole site.</p>
        <div className="space-y-3">
          {(() => { const mx = Math.max(...seo.topPages.map(p => Math.max(p.c, p.p))); return seo.topPages.map((p, i) => (
            <div key={i} className="grid grid-cols-[minmax(0,260px)_1fr_70px] items-center gap-4">
              <div className="text-sm text-[#0f1d2a] font-medium truncate">{p.page}</div>
              <div className="space-y-1">
                <div className="h-3 rounded" style={{ width: `${Math.max(2, (p.c / mx) * 100)}%`, backgroundColor: BB.blue }} />
                <div className="h-2 rounded" style={{ width: `${Math.max(2, (p.p / mx) * 100)}%`, backgroundColor: '#c4bfb0' }} />
              </div>
              <div className="text-sm font-bold text-[#0f1d2a] tabular-nums text-right">{p.c} <span className="text-[11px] font-normal text-[#6b7280]">/ {p.p}</span></div>
            </div>)); })()}
        </div>
      </div>)}

      {seo.work?.length > 0 && (
      <div className="bg-white border border-[#e5e1d6] p-6 mt-6" style={{ borderTopWidth: 3, borderTopColor: BB.blue }}>
        <div className="text-[10px] uppercase tracking-[0.18em] font-bold mb-4" style={{ color: BB.blue }}>SEO Work This Month</div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
          {seo.work.map((w, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-[#0f1d2a] leading-relaxed"><span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: BB.blue }} /><span dangerouslySetInnerHTML={{ __html: w }} /></li>
          ))}
        </ul>
      </div>)}
    </section>
  );
};


const ChannelSplit = ({ ch }) => {
  const tSpend = ch.items.reduce((a, c) => a + c.spend, 0), tLeads = ch.items.reduce((a, c) => a + c.leads, 0);
  const colors = [BB.blue, BB.green, BB.orange];
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ch.items.map((c, i) => (
          <div key={i} className="bg-white border border-[#e5e1d6] p-6" style={{ borderTopWidth: 3, borderTopColor: colors[i % 3] }}>
            <div className="text-[10px] uppercase tracking-[0.18em] font-semibold" style={{ color: colors[i % 3] }}>{c.name}</div>
            <div className="text-3xl font-bold text-[#0f1d2a] tabular-nums tracking-tight mt-2">{fmt.currency(c.spend)}</div>
            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-[#f0ece1]">
              <div><div className="text-[9px] uppercase tracking-wider text-[#6b7280] font-semibold">{ch.leadLabel || 'Leads'}</div><div className="text-lg font-bold text-[#0f1d2a] tabular-nums">{c.leads}</div></div>
              <div><div className="text-[9px] uppercase tracking-wider text-[#6b7280] font-semibold">{ch.leadLabel ? 'Cost per ' + ch.leadLabel.replace(/s$/, '') : 'Cost per Lead'}</div><div className="text-lg font-bold text-[#0f1d2a] tabular-nums">{c.leads ? fmt.currency(c.spend / c.leads) : '—'}</div></div>
            </div>
            {c.desc && <div className="text-xs text-[#6b7280] mt-3 leading-relaxed">{c.desc}</div>}
          </div>
        ))}
        <div className="bg-[#0f1d2a] text-white p-6 flex flex-col">
          <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#1796AE]">All Google Advertising</div>
          <div className="text-3xl font-bold tabular-nums tracking-tight mt-2">{fmt.currency(tSpend)}</div>
          <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/10">
            <div><div className="text-[9px] uppercase tracking-wider text-white/50 font-semibold">{ch.leadLabel || 'Leads'}</div><div className="text-lg font-bold tabular-nums">{tLeads}</div></div>
            <div><div className="text-[9px] uppercase tracking-wider text-white/50 font-semibold">{ch.leadLabel ? 'Cost per ' + ch.leadLabel.replace(/s$/, '') : 'Cost per Lead'}</div><div className="text-lg font-bold tabular-nums">{tLeads ? fmt.currency(tSpend / tLeads) : '—'}</div></div>
          </div>
          <div className="mt-4 h-2 rounded-full overflow-hidden flex bg-white/10">
            {ch.items.map((c, i) => <div key={i} style={{ width: `${(c.spend / tSpend) * 100}%`, backgroundColor: colors[i % 3] }} />)}
          </div>
          <div className="text-[11px] text-white/60 mt-2">Share of spend</div>
        </div>
      </div>
      {ch.note && <p className="text-xs text-[#6b7280] mt-3 italic leading-relaxed">{ch.note}</p>}
    </div>
  );
};

// ---- SOCIAL + WEBSITE MODULES (Hope) ----
const PLATFORM = { fb: { label: 'Facebook', color: '#1796AE' }, ig: { label: 'Instagram', color: '#D9488B' } };
const THEME_COLORS = { 'Real families': '#75B642', 'Quiz and myths': '#1796AE', 'Podcast stories': '#7C5CBF', 'Journey explainers': '#0f1d2a', 'Events': '#F48C31', 'Holidays': '#9ca3af' };

const ThemeTag = ({ name }) => {
  const color = THEME_COLORS[name] || BB.navy;
  return <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider whitespace-nowrap" style={{ backgroundColor: `${color}18`, color }}>{name}</span>;
};

const PlatformLabel = ({ p }) => (
  <div className="flex items-center gap-2 mb-3 mt-2">
    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PLATFORM[p].color }} />
    <div className="text-[11px] uppercase tracking-[0.2em] font-bold" style={{ color: PLATFORM[p].color }}>{PLATFORM[p].label}</div>
  </div>
);

const PostViewsChart = ({ posts, note }) => {
  const max = Math.max(1, ...posts.filter(p => !p.boosted).flatMap(p => [p.fb ? p.fb.views : 0, p.ig ? p.ig.views : 0]));
  const Bar = ({ v, color, boosted }) => (
    <div className="flex items-center gap-2 h-4">
      <div className="flex-1 h-3.5 bg-[#f5f1e6] rounded-sm overflow-hidden">
        <div className="h-full rounded-sm" style={{ width: `${Math.min(100, (v / max) * 100)}%`, backgroundColor: color, backgroundImage: boosted ? 'repeating-linear-gradient(45deg, rgba(255,255,255,0.35) 0 6px, transparent 6px 12px)' : 'none' }} />
      </div>
      <div className="w-24 text-[11px] tabular-nums text-[#0f1d2a] font-semibold">{fmt.number(v)}{boosted ? ' (paid)' : ''}</div>
    </div>
  );
  return (
    <div className="bg-white border border-[#e5e1d6] p-6">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#0f1d2a]">Views per Post</div>
        <div className="flex gap-4 text-xs text-[#6b7280]">
          {['fb', 'ig'].map(k => <div key={k} className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: PLATFORM[k].color }} />{PLATFORM[k].label}</div>)}
        </div>
      </div>
      <div className="space-y-4">
        {posts.map((p, i) => (
          <div key={i} className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-2 md:gap-5 items-center">
            <div>
              <div className="text-sm font-semibold text-[#0f1d2a] leading-tight">{p.title}</div>
              <div className="flex items-center gap-2 mt-1"><span className="text-[11px] text-[#6b7280] tabular-nums">{p.date}</span><ThemeTag name={p.theme} /></div>
            </div>
            <div className="space-y-1">
              {p.fb && <Bar v={p.fb.views} color={PLATFORM.fb.color} boosted={p.boosted} />}
              {p.ig ? <Bar v={p.ig.views} color={PLATFORM.ig.color} /> : <div className="text-[11px] text-[#6b7280] h-4">Not posted on Instagram</div>}
            </div>
          </div>
        ))}
      </div>
      {note && <p className="text-xs text-[#6b7280] mt-5 pt-4 border-t border-[#f0ece1] italic leading-relaxed">{note}</p>}
    </div>
  );
};

const ThemeChart = ({ posts, note }) => {
  const names = [...new Set(posts.map(p => p.theme))];
  const rows = names.map(n => {
    const ps = posts.filter(p => p.theme === n && !p.boosted);
    const fb = ps.filter(p => p.fb), ig = ps.filter(p => p.ig);
    return { name: n, n: ps.length, fb: fb.length ? fb.reduce((a, p) => a + p.fb.views, 0) / fb.length : 0, ig: ig.length ? ig.reduce((a, p) => a + p.ig.views, 0) / ig.length : 0 };
  }).filter(r => r.n > 0).sort((a, b) => b.fb - a.fb);
  const max = Math.max(1, ...rows.flatMap(r => [r.fb, r.ig]));
  return (
    <div className="bg-white border border-[#e5e1d6] p-6">
      <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#0f1d2a] mb-5">Average Views per Post, by Theme</div>
      <div className="space-y-4">
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-[150px_1fr] gap-4 items-center">
            <div><ThemeTag name={r.name} /><div className="text-[11px] text-[#6b7280] mt-1">{r.n} post{r.n > 1 ? 's' : ''}</div></div>
            <div className="space-y-1">
              {[['fb', r.fb], ['ig', r.ig]].map(([k, v]) => (
                <div key={k} className="flex items-center gap-2">
                  <div className="flex-1 h-3.5 bg-[#f5f1e6] rounded-sm overflow-hidden"><div className="h-full rounded-sm" style={{ width: `${(v / max) * 100}%`, backgroundColor: PLATFORM[k].color }} /></div>
                  <div className="w-12 text-[11px] tabular-nums font-semibold text-[#0f1d2a]">{fmt.number(Math.round(v))}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {note && <p className="text-xs text-[#6b7280] mt-5 pt-4 border-t border-[#f0ece1] italic leading-relaxed">{note}</p>}
    </div>
  );
};

const PostTable = ({ posts }) => (
  <div className="bg-white border border-[#e5e1d6] overflow-x-auto">
    <table className="w-full text-sm min-w-[860px]">
      <thead className="bg-[#0f1d2a] text-white">
        <tr>
          <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">Post</th>
          <th className="text-left px-3 py-3 font-semibold text-[11px] uppercase tracking-wider">Theme</th>
          {['FB Views','FB Interactions','FB Link Clicks','IG Views','IG Reach','IG Interactions'].map(h => <th key={h} className="text-right px-3 py-3 font-semibold text-[11px] uppercase tracking-wider">{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {posts.map((p, i) => (
          <tr key={i} className="border-t border-[#e5e1d6] hover:bg-[#faf8f3]">
            <td className="px-5 py-3"><div className="font-medium text-[#0f1d2a]">{p.title}</div><div className="text-[11px] text-[#6b7280]">{p.date}{p.ig && p.ig.carousel ? ' · carousel on Instagram' : ''}</div></td>
            <td className="px-3 py-3"><ThemeTag name={p.theme} /></td>
            <td className="text-right px-3 py-3 tabular-nums font-semibold">{fmt.number(p.fb.views)}</td>
            <td className="text-right px-3 py-3 tabular-nums">{p.fb.inter}</td>
            <td className="text-right px-3 py-3 tabular-nums">{p.fb.link || <span className="text-[#6b7280]">—</span>}</td>
            <td className="text-right px-3 py-3 tabular-nums font-semibold">{p.ig ? fmt.number(p.ig.views) : <span className="text-[#6b7280]">—</span>}</td>
            <td className="text-right px-3 py-3 tabular-nums">{p.ig ? p.ig.reach : <span className="text-[#6b7280]">—</span>}</td>
            <td className="text-right px-3 py-3 tabular-nums">{p.ig ? p.ig.inter : <span className="text-[#6b7280]">—</span>}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const StatTile = ({ s }) => (
  <div className="bg-white border border-[#e5e1d6] p-5">
    <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#6b7280]">{s.label}</div>
    <div className="text-2xl font-bold text-[#0f1d2a] tabular-nums mt-2">{s.value}</div>
    <div className="text-xs text-[#6b7280] mt-1 leading-snug">{s.sub}</div>
  </div>
);

const WeeklyForms = ({ weeks }) => {
  const max = Math.max(1, ...weeks.map(w => w.accepted + w.rejected));
  return (
    <div className="bg-white border border-[#e5e1d6] p-6">
      <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#0f1d2a] mb-6">Forms by Week</div>
      <div className="flex items-end gap-4 h-52">
        {weeks.map((w, i) => {
          const tot = w.accepted + w.rejected;
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
              <div className="text-xs font-bold text-[#0f1d2a] tabular-nums">{w.accepted}</div>
              <div className="w-full max-w-[64px] flex flex-col justify-end rounded-t overflow-hidden" style={{ height: `${(tot / max) * 80}%` }}>
                {w.rejected > 0 && <div style={{ height: `${(w.rejected / tot) * 100}%`, backgroundColor: BB.orange }} />}
                <div style={{ height: `${(w.accepted / tot) * 100}%`, backgroundColor: BB.green }} />
              </div>
              <div className="text-[11px] text-[#6b7280] text-center leading-tight">{w.label}</div>
            </div>
          );
        })}
      </div>
      <div className="flex gap-4 mt-5 pt-4 border-t border-[#f0ece1] text-xs text-[#6b7280]">
        <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: BB.green }} />Accepted (number shown)</div>
        <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: BB.orange }} />Rejected</div>
      </div>
    </div>
  );
};

const ChannelBars = ({ rows, note }) => {
  const max = Math.max(1, ...rows.flatMap(r => [r.c, r.p]));
  return (
    <div className="bg-white border border-[#e5e1d6] p-6">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#0f1d2a]">Website Visits by Channel</div>
        <div className="flex gap-4 text-xs text-[#6b7280]">
          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: BB.blue }} />November</div>
          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: '#c4bfb0' }} />October</div>
        </div>
      </div>
      <div className="space-y-3">
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-[120px_1fr] gap-4 items-center">
            <div className="text-sm text-[#0f1d2a]">{r.name}</div>
            <div className="space-y-1">
              {[[r.c, BB.blue, true], [r.p, '#c4bfb0', false]].map(([v, color, bold], j) => (
                <div key={j} className="flex items-center gap-2">
                  <div className="flex-1 h-3 bg-[#f5f1e6] rounded-sm overflow-hidden"><div className="h-full rounded-sm" style={{ width: `${(v / max) * 100}%`, backgroundColor: color }} /></div>
                  <div className={`w-10 text-[11px] tabular-nums ${bold ? 'font-bold text-[#0f1d2a]' : 'text-[#6b7280]'}`}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {note && <p className="text-xs text-[#6b7280] mt-5 pt-4 border-t border-[#f0ece1] italic leading-relaxed">{note}</p>}
    </div>
  );
};


// ============================================================================
// MAIN
// ============================================================================

export default function Dashboard() {
  const [monthKey, setMonthKey] = useState(DEFAULT_MONTH);
  const M = MONTHS[monthKey];
  const S = M.social, W = M.website;
  const SECTIONS = ['summary', S && 'social', W && 'website', M.channels && 'channels', 'kpis', M.leadTypes && 'leads', 'campaigns', 'competition', 'search', 'headlines', 'descriptions', 'plan'].filter(Boolean);
  const N = (key) => String(SECTIONS.indexOf(key) + 1).padStart(2, '0');

  return (
    <div className="min-h-screen bg-[#faf8f3]">


      {/* ============ HEADER ============ */}
      <header className="bg-[#0f1d2a] text-white sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img src={LOGO} alt="Niche Finder Marketing" className="w-12 h-12 rounded-xl bg-white p-1" />
            <div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-[#1796AE] font-semibold">Niche Finder Marketing</div>
              <div className="text-base font-semibold">Monthly Marketing Report</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50 font-semibold hidden sm:block">Reporting Period</span>
            <div className="relative">
              <select
                value={monthKey}
                onChange={(e) => setMonthKey(e.target.value)}
                className="appearance-none bg-white/10 border border-white/20 text-white font-semibold text-sm rounded-lg pl-4 pr-10 py-2.5 cursor-pointer hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#1796AE] tabular-nums"
                style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
              >
                {MONTH_ORDER.map((k) => (
                  <option key={k} value={k} style={{ color: '#0f1d2a' }}>{MONTHS[k].label}</option>
                ))}
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/70" />
            </div>
          </div>
        </div>
      </header>

      {/* ============ CLIENT BANNER ============ */}
      <div className="bg-white border-b border-[#e5e1d6]">
        <div className="max-w-7xl mx-auto px-8 py-10">
          <div className="flex items-center justify-between gap-6 flex-wrap">
            <div>
              <div className="text-[11px] uppercase tracking-[0.3em] text-[#1796AE] font-bold mb-3">Prepared for</div>
              <h1 className="text-5xl font-bold text-[#0f1d2a] tracking-tight leading-none">{CLIENT.name}</h1>
            </div>
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-[0.25em] text-[#1796AE] font-semibold">Period</div>
              <div className="text-lg font-bold text-[#0f1d2a] tabular-nums">{M.label}</div>
              <div className="text-xs text-[#6b7280] tabular-nums">{M.periodCurrent}</div>
            </div>
          </div>
          <p className="mt-4 text-[#6b7280] max-w-3xl leading-relaxed">{M.subtitle}</p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-8 py-12 space-y-16">

        {/* ============ EXECUTIVE SUMMARY ============ */}
        <section>
          <SectionHeader icon={FileText} eyebrow={`${N("summary")} / Overview`} title="Executive Summary" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border-l-4 border-[#75B642] p-6">
              <div className="text-[10px] uppercase tracking-wider text-[#75B642] font-bold mb-2">Wins</div>
              <HtmlList items={M.execSummary.wins} />
            </div>
            <div className="bg-white border-l-4 border-[#F48C31] p-6">
              <div className="text-[10px] uppercase tracking-wider text-[#F48C31] font-bold mb-2">Watch</div>
              <HtmlList items={M.execSummary.watch} />
            </div>
            <div className="bg-white border-l-4 border-[#1796AE] p-6">
              <div className="text-[10px] uppercase tracking-wider text-[#1796AE] font-bold mb-2">Next Month Focus</div>
              <HtmlList items={M.execSummary.nextFocus} />
              <p className="text-[#6b7280] italic pt-2 text-sm">Full plan in Section {N("plan")} ↓</p>
            </div>
          </div>
        </section>

        {/* ============ ORGANIC SOCIAL ============ */}
        {S && (
        <section>
          <SectionHeader icon={Users} eyebrow={`${N("social")} / Social`} title="Organic Social: Facebook and Instagram" subtitle={S.period} />
          <PlatformLabel p="fb" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">{S.facebook.map((k, i) => <KpiCard key={i} kpi={k} />)}</div>
          <PlatformLabel p="ig" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">{S.instagram.map((k, i) => <KpiCard key={i} kpi={k} />)}</div>
          {S.kpiNote && <p className="text-xs text-[#6b7280] mt-3 italic leading-relaxed">{S.kpiNote}</p>}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">{S.extras.map((s, i) => <StatTile key={i} s={s} />)}</div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
            <ThemeChart posts={S.posts} note={S.themesNote} />
            <div className="bg-white border border-[#e5e1d6] p-6" style={{ borderTopWidth: 3, borderTopColor: BB.green }}>
              <div className="text-[10px] uppercase tracking-[0.18em] font-bold mb-4" style={{ color: BB.green }}>What Worked and What Didn't</div>
              <ul className="space-y-3">
                {S.themes.map((t, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm text-[#0f1d2a] leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: BB.green }} />
                    <span dangerouslySetInnerHTML={{ __html: t }} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6"><PostViewsChart posts={S.posts} note={S.postsNote} /></div>
          <div className="mt-6"><PostTable posts={S.posts} /></div>

          {S.seo && (<>
          <div className="flex items-center gap-2 mt-10 mb-4"><Sparkles size={16} className="text-[#1796AE]" /><div className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#0f1d2a]">Getting Found: Social and Search</div></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {S.seo.map((c, i) => (
              <div key={i} className="bg-white border border-[#e5e1d6] p-5" style={{ borderLeftWidth: 3, borderLeftColor: BB.blue }}>
                <div className="font-semibold text-[#0f1d2a] text-sm mb-1.5">{c.title}</div>
                <div className="text-sm text-[#6b7280] leading-relaxed">{c.body}</div>
              </div>
            ))}
          </div>
          </>)}
        </section>
        )}

        {/* ============ WEBSITE ============ */}
        {W && (
        <section>
          <SectionHeader icon={ClipboardList} eyebrow={`${N("website")} / Website`} title="Website Forms and Visits" subtitle="From Google Analytics. November vs. October" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{W.kpis.map((k, i) => <KpiCard key={i} kpi={k} />)}</div>
          {W.kpiNote && <p className="text-xs text-[#6b7280] mt-3 italic leading-relaxed">{W.kpiNote}</p>}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <WeeklyForms weeks={W.weekly} />
            <ChannelBars rows={W.channels} note={W.channelsNote} />
          </div>
          {W.trackingNote && <div className="mt-6"><Note><span dangerouslySetInnerHTML={{ __html: W.trackingNote }} /></Note></div>}
        </section>
        )}

        {/* ============ AD SPEND SPLIT ============ */}
        {M.channels && (
        <section>
          <SectionHeader icon={BarChart3} eyebrow={`${N("channels")} / Google Ads`} title={M.channels.title} subtitle={M.channels.subtitle} />
          <ChannelSplit ch={M.channels} />
        </section>
        )}

        {/* ============ KPI GRID ============ */}
        <section>
          <SectionHeader icon={BarChart3} eyebrow={`${N("kpis")} / Google Ads`} title={M.kpiTitle || "Account-Wide KPIs"} subtitle="First full month for the state campaigns. Green means better than October, orange means worse" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <KpiCard kpi={M.kpis.spend} />
            <KpiCard kpi={M.kpis.impressions} />
            <KpiCard kpi={M.kpis.ctr} />
            <KpiCard kpi={M.kpis.cpc} />
            <KpiCard kpi={M.kpis.conversions} />
            <KpiCard kpi={M.kpis.cvr} />
            <KpiCard kpi={M.kpis.costPerConv} />
            <div className="bg-[#0f1d2a] text-white border border-[#0f1d2a] p-6 flex flex-col justify-between">
              <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#1796AE]">Month Verdict</div>
              <div>
                <div className="text-3xl font-bold tabular-nums tracking-tight">{M.netResult.value}</div>
                <div className="text-xs text-white/60 mt-1">{M.netResult.sub}</div>
              </div>
              <div className="text-[11px] text-white/70 leading-snug">{M.netResult.note}</div>
            </div>
          </div>
          {M.kpiFootnote && <p className="text-xs text-[#6b7280] mt-3 italic">{M.kpiFootnote}</p>}
        </section>

        {/* ============ LEADS BY TYPE ============ */}
        {M.leadTypes && (
        <section>
          <SectionHeader icon={Phone} eyebrow={`${N("leads")} / Leads`} title="What Kind of Conversions Came In" subtitle={(s => s.charAt(0).toUpperCase() + s.slice(1))(LEAD_TYPES.map(t => t.label.toLowerCase()).join(", ").replace(/, ([^,]*)$/, " and $1")) + ", by state"} />
          <LeadTypeBreakdown lt={M.leadTypes} />
        </section>
        )}

        {/* ============ CAMPAIGN PERFORMANCE ============ */}
        <section>
          <SectionHeader icon={Target} eyebrow={`${N("campaigns")} / Campaigns`} title="Campaign Performance by State" subtitle="First full month, so there are no month-over-month changes yet" />
          <div className="bg-white border border-[#e5e1d6] overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#0f1d2a] text-white">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">Campaign</th>
                  {['Ads Shown','Clicks','Click Rate','Cost / Click','Spend','Conversions','Cost / Conv.','Conv. Rate'].map(h => <th key={h} className="text-right px-3 py-3 font-semibold text-[11px] uppercase tracking-wider">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {M.campaigns.map((c, i) => (
                  <tr key={i} className="border-t border-[#e5e1d6] hover:bg-[#faf8f3]">
                    <td className="px-5 py-4"><div className="font-semibold text-[#0f1d2a]">{c.name}</div><div className="text-[11px] text-[#6b7280] mt-0.5">{c.status} · ${c.budget}/day budget</div></td>
                    <td className="text-right px-3 py-4 tabular-nums"><div className="font-semibold text-[#0f1d2a]">{fmt.number(c.impressions.c)}</div><Delta curr={c.impressions.c} prior={c.impressions.p} direction="up" /></td>
                    <td className="text-right px-3 py-4 tabular-nums"><div className="font-semibold text-[#0f1d2a]">{fmt.number(c.clicks.c)}</div><Delta curr={c.clicks.c} prior={c.clicks.p} direction="up" /></td>
                    <td className="text-right px-3 py-4 tabular-nums"><div className="font-semibold text-[#0f1d2a]">{fmt.percent(c.ctr.c)}</div><Delta curr={c.ctr.c} prior={c.ctr.p} direction="up" /></td>
                    <td className="text-right px-3 py-4 tabular-nums"><div className="font-semibold text-[#0f1d2a]">{fmt.currency(c.cpc.c)}</div><Delta curr={c.cpc.c} prior={c.cpc.p} direction="down" /></td>
                    <td className="text-right px-3 py-4 tabular-nums"><div className="font-semibold text-[#0f1d2a]">{fmt.currency(c.cost.c)}</div><Delta curr={c.cost.c} prior={c.cost.p} direction="neutral" /></td>
                    <td className="text-right px-3 py-4 tabular-nums"><div className="font-semibold text-[#0f1d2a]">{c.conv.c}</div><Delta curr={c.conv.c} prior={c.conv.p} direction="up" /></td>
                    <td className="text-right px-3 py-4 tabular-nums"><div className="font-semibold text-[#0f1d2a]">{c.conv.c > 0 ? fmt.currency(c.cpa.c) : '—'}</div>{c.conv.c > 0 && <Delta curr={c.cpa.c} prior={c.cpa.p} direction="down" />}</td>
                    <td className="text-right px-3 py-4 tabular-nums"><div className="font-semibold text-[#0f1d2a]">{fmt.percent(c.cvr.c)}</div><Delta curr={c.cvr.c} prior={c.cvr.p} direction="up" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ============ COMPETITIVE LANDSCAPE ============ */}
        <section>
          <SectionHeader icon={Swords} eyebrow={`${N("competition")} / Competition`} title="Who Else Shows Up in the Same Searches" subtitle={`Other advertisers in the same searches, and how often ${CLIENT.short} showed up`} />
          <Note>Google builds this list from the actual searches where {CLIENT.possessive} ads ran. These are the advertisers who showed up in those same searches. It is not a list we picked.</Note>
          <div className="bg-white border border-[#e5e1d6] overflow-hidden mb-6">
            <div className="px-5 py-3 bg-[#faf8f3] border-b border-[#e5e1d6]"><div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#0f1d2a]">Advertisers in the Same Searches</div></div>
            <table className="w-full text-sm">
              <thead className="bg-[#0f1d2a] text-white">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider">Advertiser</th>
                  {['How Often They Showed','Showed With Us','Ranked Above Us','Top of Page','Very Top Spot'].map(h => <th key={h} className="text-right px-3 py-3 font-semibold text-[11px] uppercase tracking-wider">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {M.auctionInsights.map((a, i) => (
                  <tr key={i} className={`border-t border-[#e5e1d6] ${a.isUs ? 'bg-[#1796AE]/8' : 'hover:bg-[#faf8f3]'}`}>
                    <td className="px-5 py-3 font-medium text-[#0f1d2a]"><div className="flex items-center gap-2">{a.isUs && <div className="w-1.5 h-1.5 rounded-full bg-[#1796AE]" />}<span className={a.isUs ? 'font-bold' : ''}>{a.domain}</span></div></td>
                    <td className="text-right px-3 py-3 tabular-nums font-semibold">{a.is}</td>
                    <td className="text-right px-3 py-3 tabular-nums">{a.overlap !== null ? fmt.percent(a.overlap) : '—'}</td>
                    <td className="text-right px-3 py-3 tabular-nums">{a.posAbove !== null ? fmt.percent(a.posAbove) : '—'}</td>
                    <td className="text-right px-3 py-3 tabular-nums">{fmt.percent(a.topPage)}</td>
                    <td className="text-right px-3 py-3 tabular-nums">{fmt.percent(a.absTop)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#6b7280] mb-8 italic leading-relaxed" dangerouslySetInnerHTML={{ __html: '<strong>How to read it:</strong> "Showed With Us" is how often they appeared in the same search as ' + CLIENT.short + '. "Ranked Above Us" is how often, in those shared searches, their ad sat higher. ' + M.competitiveNote.replace(/^Overlap = .*?outrank us\. /, '') }} />

          {M.isByCampaign?.length > 0 && (<>
          <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#0f1d2a] mb-1">How Often Each Campaign Showed Up</div>
          <p className="text-xs text-[#6b7280] mb-4">Out of every search the campaign was eligible for: green is how often the ad showed, blue is missed because other ads ranked higher, orange is missed because the daily budget ran out.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {M.isByCampaign.map((c, i) => {
              const isNum = parseFloat(c.is.c) || 5;
              const lostRank = c.lostRank.c, lostBudget = c.lostBudget.c;
              const total = isNum + lostRank + lostBudget;
              const isW = (isNum / total) * 100, rankW = (lostRank / total) * 100, budgetW = (lostBudget / total) * 100;
              const hasPrior = c.lostRank.p !== null && c.lostRank.p !== undefined;
              const rankChange = hasPrior ? c.lostRank.c - c.lostRank.p : 0;
              const budgetChange = hasPrior ? c.lostBudget.c - c.lostBudget.p : 0;
              const bottleneckColor = c.bottleneck === 'budget' ? BB.orange : BB.blue;
              return (
                <div key={i} className="bg-white border border-[#e5e1d6] p-5">
                  <div className="font-semibold text-[#0f1d2a] mb-1 text-sm">{c.name}</div>
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full mb-4" style={{ backgroundColor: `${bottleneckColor}15`, color: bottleneckColor }}><span className="text-[10px] font-bold uppercase tracking-wider">Held back by: {c.bottleneck === 'volume' ? 'search volume' : c.bottleneck === 'rank' ? 'ad rank' : 'budget'}</span></div>
                  <div className="flex h-8 rounded overflow-hidden mb-4 border border-[#e5e1d6]">
                    <div className="flex items-center justify-center text-[10px] font-bold text-white" style={{ width: `${isW}%`, backgroundColor: BB.green }}>{isW > 8 ? c.is.c : ''}</div>
                    <div className="flex items-center justify-center text-[10px] font-bold text-white" style={{ width: `${rankW}%`, backgroundColor: BB.blue }}>{rankW > 12 ? `${lostRank.toFixed(0)}%` : ''}</div>
                    <div className="flex items-center justify-center text-[10px] font-bold text-white" style={{ width: `${budgetW}%`, backgroundColor: BB.orange }}>{budgetW > 12 ? `${lostBudget.toFixed(0)}%` : ''}</div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs mb-4">
                    <div><div className="flex items-center gap-1.5 mb-1"><div className="w-2 h-2 rounded-sm" style={{ backgroundColor: BB.green }} /><span className="text-[#6b7280] uppercase tracking-wider text-[9px] font-semibold">Showed</span></div><div className="font-bold text-[#0f1d2a] tabular-nums">{c.is.c}</div></div>
                    <div><div className="flex items-center gap-1.5 mb-1"><div className="w-2 h-2 rounded-sm" style={{ backgroundColor: BB.blue }} /><span className="text-[#6b7280] uppercase tracking-wider text-[9px] font-semibold">Missed: Rank</span></div><div className="font-bold text-[#0f1d2a] tabular-nums">{lostRank.toFixed(1)}%{hasPrior && <span className="ml-1.5 text-[10px] font-semibold" style={{ color: rankChange < 0 ? BB.green : BB.orange }}>{rankChange >= 0 ? '+' : ''}{rankChange.toFixed(1)}pp</span>}</div></div>
                    <div><div className="flex items-center gap-1.5 mb-1"><div className="w-2 h-2 rounded-sm" style={{ backgroundColor: BB.orange }} /><span className="text-[#6b7280] uppercase tracking-wider text-[9px] font-semibold">Missed: Budget</span></div><div className="font-bold text-[#0f1d2a] tabular-nums">{lostBudget.toFixed(1)}%{hasPrior && <span className="ml-1.5 text-[10px] font-semibold" style={{ color: budgetChange < 0 ? BB.green : BB.orange }}>{budgetChange >= 0 ? '+' : ''}{budgetChange.toFixed(1)}pp</span>}</div></div>
                  </div>
                  <div className="text-xs text-[#0f1d2a] leading-relaxed bg-[#faf8f3] p-3 border-l-2" style={{ borderColor: bottleneckColor }}>{c.insight}</div>
                </div>
              );
            })}
          </div>
          </>)}
        </section>

        {/* ============ TOP SEARCH TERMS ============ */}
        <section>
          <SectionHeader icon={Search} eyebrow={`${N("search")} / Search Terms`} title="What People Searched" subtitle={`The searches that triggered ${CLIENT.possessive} ads, by spend. Searches that produced a conversion are highlighted`} />
          <div className="bg-white border border-[#e5e1d6] overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#0f1d2a] text-white">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider w-12">#</th>
                  <th className="text-left px-3 py-3 font-semibold text-[11px] uppercase tracking-wider">Search Term</th>
                  {M.topSearchTerms.some(t => t.campaign) && <th className="text-left px-3 py-3 font-semibold text-[11px] uppercase tracking-wider">Campaign</th>}
                  {['Ads Shown','Clicks','Spend','Conversions','Cost / Conv.'].map(h => <th key={h} className="text-right px-3 py-3 font-semibold text-[11px] uppercase tracking-wider">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {M.topSearchTerms.map((t, i) => (
                  <tr key={i} className={`border-t border-[#e5e1d6] hover:bg-[#faf8f3] ${t.conv > 0 ? 'bg-[#75B642]/5' : ''}`}>
                    <td className="px-5 py-3 text-[#6b7280] tabular-nums text-xs">{String(i + 1).padStart(2, '0')}</td>
                    <td className="px-3 py-3 font-medium text-[#0f1d2a]">{t.term}</td>
                    {M.topSearchTerms.some(x => x.campaign) && <td className="px-3 py-3"><CampaignTag name={t.campaign} /></td>}
                    <td className="text-right px-3 py-3 tabular-nums">{fmt.number(t.impr)}</td>
                    <td className="text-right px-3 py-3 tabular-nums">{t.clicks}</td>
                    <td className="text-right px-3 py-3 tabular-nums font-semibold">{fmt.currency(t.cost)}</td>
                    <td className="text-right px-3 py-3 tabular-nums">{t.conv > 0 ? <span className="inline-block px-2 py-0.5 bg-[#75B642] text-white rounded text-xs font-semibold">{t.conv}</span> : <span className="text-[#6b7280]">—</span>}</td>
                    <td className="text-right px-3 py-3 tabular-nums">{t.conv > 0 ? fmt.currency(t.cost / t.conv) : <span className="text-[#6b7280]">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#6b7280] mt-3 italic">Rows highlighted in green produced a conversion.{M.hiddenTermsNote ? ' ' + M.hiddenTermsNote : ''}</p>
          <div className="bg-white border-l-4 border-[#75B642] p-4 mt-4 text-sm text-[#0f1d2a] leading-relaxed">
            <strong>{M.searchNoteTitle || 'Negative keywords'}: </strong>{M.negativesNote || (M.negativesAdded.length === 0 ? 'No negative keywords needed this month.' : `${M.negativesAdded.length} added this month.`)}
          </div>
        </section>

        {/* ============ TOP HEADLINES ============ */}
        <section>
          <SectionHeader icon={Megaphone} eyebrow={`${N("headlines")} / Ad Copy`} title="Top Headlines" subtitle={M.topHeadlines.some(h => h.conv !== undefined) ? "The headlines shown most often. These run in all four state campaigns" : "The headlines shown most often, with the campaign each one runs in. This export reports clicks, not leads, per headline"} />
          {M.topHeadlines.some(h => h.conv !== undefined) && <Note><strong>These lead counts overlap.</strong> Each ad shows 2 or 3 headlines at once, so when an ad brings in a conversion, every headline in it gets credit. Don't add them up; use them to compare headlines. Half numbers (like 6.5) happen when Google splits credit for one conversion across more than one ad click.</Note>}
          {M.adCopyNote && <p className="text-sm text-[#0f1d2a] mb-4 leading-relaxed">{M.adCopyNote}</p>}
          <div className="bg-white border border-[#e5e1d6] overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#0f1d2a] text-white">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold text-[11px] uppercase tracking-wider w-12">#</th>
                  <th className="text-left px-3 py-3 font-semibold text-[11px] uppercase tracking-wider">Headline</th>
                  {M.topHeadlines.some(h => h.campaign) && <th className="text-left px-3 py-3 font-semibold text-[11px] uppercase tracking-wider">Campaign</th>}
                  {(M.topHeadlines.some(h => h.conv !== undefined) ? ['Ads Shown','Clicks','Click Rate','Conversions Credited','Cost / Conv.'] : ['Ads Shown','Clicks','Click Rate']).map(h => <th key={h} className="text-right px-3 py-3 font-semibold text-[11px] uppercase tracking-wider">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {M.topHeadlines.map((h, i) => (
                  <tr key={i} className="border-t border-[#e5e1d6] hover:bg-[#faf8f3]">
                    <td className="px-5 py-3 text-[#6b7280] tabular-nums text-xs">{String(i + 1).padStart(2, '0')}</td>
                    <td className="px-3 py-3 font-medium text-[#0f1d2a]">{h.text}</td>
                    {M.topHeadlines.some(x => x.campaign) && <td className="px-3 py-3"><CampaignTag name={h.campaign} /></td>}
                    <td className="text-right px-3 py-3 tabular-nums">{fmt.number(h.impr)}</td>
                    <td className="text-right px-3 py-3 tabular-nums">{h.clicks}</td>
                    <td className="text-right px-3 py-3 tabular-nums">{fmt.percent(h.ctr)}</td>
                    {h.conv !== undefined && <>
                    <td className="text-right px-3 py-3 tabular-nums">{h.conv > 0 ? <span className="inline-block px-2 py-0.5 bg-[#75B642] text-white rounded text-xs font-semibold">{h.conv}</span> : <span className="text-[#6b7280]">—</span>}</td>
                    <td className="text-right px-3 py-3 tabular-nums">{h.cpa > 0 ? fmt.currency(h.cpa) : <span className="text-[#6b7280]">—</span>}</td>
                    </>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ============ TOP DESCRIPTIONS ============ */}
        <section>
          <SectionHeader icon={Megaphone} eyebrow={`${N("descriptions")} / Ad Copy`} title="Top Descriptions" subtitle={M.topDescriptions.some(d => d.conv !== undefined) ? "The descriptions shown most often. Conversion counts overlap the same way headline counts do" : "The descriptions shown most often, with the campaign each one runs in"} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {M.topDescriptions.map((d, i) => (
              <div key={i} className="bg-white border border-[#e5e1d6] p-5 hover:border-[#1796AE] transition-colors">
                <div className="flex items-start justify-between gap-3 mb-3"><div className="text-[#0f1d2a] leading-relaxed text-sm flex-1">"{d.text}"</div><div className="flex flex-col items-end gap-1"><div className="text-[10px] uppercase tracking-wider text-[#6b7280] font-semibold tabular-nums">#{String(i + 1).padStart(2, '0')}</div><CampaignTag name={d.campaign} /></div></div>
                <div className="grid grid-cols-4 gap-2 pt-3 border-t border-[#f0ece1]">
                  <div><div className="text-[9px] uppercase tracking-wider text-[#6b7280] font-semibold">Ads Shown</div><div className="text-sm font-bold text-[#0f1d2a] tabular-nums">{fmt.number(d.impr)}</div></div>
                  <div><div className="text-[9px] uppercase tracking-wider text-[#6b7280] font-semibold">Click Rate</div><div className="text-sm font-bold text-[#0f1d2a] tabular-nums">{fmt.percent(d.ctr)}</div></div>
                  {d.conv !== undefined ? <>
                  <div><div className="text-[9px] uppercase tracking-wider text-[#6b7280] font-semibold">Conversions</div><div className="text-sm font-bold text-[#0f1d2a] tabular-nums">{d.conv}</div></div>
                  <div><div className="text-[9px] uppercase tracking-wider text-[#6b7280] font-semibold">Cost / Conv.</div><div className="text-sm font-bold text-[#0f1d2a] tabular-nums">{d.cpa > 0 ? fmt.currency(d.cpa) : '—'}</div></div>
                  </> : <div><div className="text-[9px] uppercase tracking-wider text-[#6b7280] font-semibold">Clicks</div><div className="text-sm font-bold text-[#0f1d2a] tabular-nums">{d.clicks}</div></div>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============ RECOMMENDATIONS ============ */}
        <section>
          <SectionHeader icon={Lightbulb} eyebrow={`${N("plan")} / Plan`} title={M.plan ? M.plan.label : 'Recommendations & Next Month Strategy'} subtitle={M.plan ? 'What we changed, what comes next, and what we need from you' : 'Prioritized actions based on the month\'s data'} />
          {M.plan ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { title: 'What We Changed', items: M.plan.changed, color: BB.green },
              { title: 'What\'s Next', items: M.plan.next, color: BB.blue },
              { title: 'What We Need From You', items: M.plan.needFromYou, color: BB.orange },
            ].map((col, i) => (
              <div key={i} className="bg-white border border-[#e5e1d6] p-6" style={{ borderTopWidth: 3, borderTopColor: col.color }}>
                <div className="text-[10px] uppercase tracking-[0.18em] font-bold mb-4" style={{ color: col.color }}>{col.title}</div>
                <ul className="space-y-3">
                  {col.items.map((it, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm text-[#0f1d2a] leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: col.color }} />
                      <span dangerouslySetInnerHTML={{ __html: it }} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          ) : (
          <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {M.recommendations.map((r, i) => (
              <div key={i} className="bg-white border border-[#e5e1d6] p-6 transition-colors" style={{ borderTopWidth: 3, borderTopColor: r.accent }}>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.18em] font-bold mb-1" style={{ color: r.accent }}>{r.kicker}</div>
                    <h3 className="text-lg font-bold text-[#0f1d2a] leading-tight">{r.title}</h3>
                  </div>
                  <div className="text-white px-3 py-1 rounded text-[11px] font-bold uppercase tracking-wider whitespace-nowrap" style={{ backgroundColor: r.badgeBg }}>{r.badge}</div>
                </div>
                {r.highlight && (
                  <div className="bg-[#faf8f3] p-4 mb-4 border-l-4" style={{ borderColor: r.accent }}>
                    <div className="flex items-baseline gap-3 flex-wrap">
                      <div className="text-[10px] uppercase tracking-wider text-[#6b7280] font-semibold">{r.highlight.label}</div>
                      <div className="text-2xl font-bold text-[#0f1d2a] tabular-nums">{r.highlight.value}</div>
                      <div className="text-sm font-semibold" style={{ color: r.accent }}>{r.highlight.sub}</div>
                    </div>
                  </div>
                )}
                {r.metrics && (
                  <div className="bg-[#faf8f3] p-4 mb-4 border-l-4" style={{ borderColor: r.accent }}>
                    <div className="grid grid-cols-3 gap-3 text-sm">
                      {r.metrics.map((m, j) => <div key={j}><div className="text-[10px] uppercase tracking-wider text-[#6b7280] font-semibold">{m.label}</div><div className="font-bold text-[#0f1d2a]">{m.value}</div></div>)}
                    </div>
                  </div>
                )}
                {r.note && <div className="bg-[#faf8f3] p-4 mb-4 border-l-4 text-sm text-[#0f1d2a]" style={{ borderColor: r.accent }} dangerouslySetInnerHTML={{ __html: r.note }} />}
                {r.body.map((p, j) => <p key={j} className={`text-sm text-[#0f1d2a] leading-relaxed ${j < r.body.length - 1 ? 'mb-3' : ''}`} dangerouslySetInnerHTML={{ __html: p }} />)}
              </div>
            ))}
          </div>

          <div className="mt-8 bg-[#0f1d2a] text-white p-6">
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#1796AE] font-bold mb-4">{M.actionSummaryLabel}</div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
              {M.actionSummary.map((a, i) => (
                <div key={i} className="pl-3" style={{ borderLeftWidth: 2, borderLeftColor: a.accent }}>
                  <div className="font-bold">{a.label}</div>
                  <div className="text-white/60 text-xs mt-1">{a.sub}</div>
                </div>
              ))}
            </div>
          </div>
          </>
          )}
        </section>

      </main>

      {/* ============ FOOTER ============ */}
      <footer className="bg-[#0f1d2a] text-white mt-20">
        <div className="max-w-7xl mx-auto px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4"><img src={LOGO} alt="Niche Finder Marketing" className="w-10 h-10 rounded-xl bg-white p-1" /><div className="font-semibold">Niche Finder Marketing</div></div>
              <p className="text-sm text-white/60 leading-relaxed">Boutique digital marketing agency specializing in PPC, SEO, social, and email for high-intent service businesses.</p>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#1796AE] font-semibold mb-3">Account Team</div>
              <div className="text-sm text-white/80 space-y-1">
                <div>Jack Feldman, Lead Strategist</div>
                
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#1796AE] font-semibold mb-3">Report Generated</div>
              <div className="text-sm text-white/80">{M.label} reporting cycle</div>
              <div className="text-xs text-white/50 mt-2 tabular-nums">Data via Meta Business Suite, Google Analytics and Google Ads</div>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-6 flex items-center justify-between text-xs text-white/50">
            <div>© 2026 Niche Finder Marketing</div>
            <div className="tabular-nums">Confidential. For client use only.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
