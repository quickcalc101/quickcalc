/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://quickcalc.vercel.app',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
    ],
  },
  changefreq: 'monthly',
  priority: 0.7,
  additionalPaths: async (config) => [
    { loc: '/calculators/take-home-pay', changefreq: 'monthly', priority: 1.0 },
    { loc: '/calculators/mortgage',      changefreq: 'monthly', priority: 0.9 },
    { loc: '/calculators/stamp-duty',    changefreq: 'monthly', priority: 0.9 },
    { loc: '/calculators/loan',          changefreq: 'monthly', priority: 0.8 },
    { loc: '/calculators/savings',       changefreq: 'monthly', priority: 0.8 },
    { loc: '/about',                     changefreq: 'yearly',  priority: 0.5 },
    { loc: '/privacy',                   changefreq: 'yearly',  priority: 0.4 },
  ],
}
