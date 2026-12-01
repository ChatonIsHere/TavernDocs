import apiLinks from './src/remark/api-links.mjs';
import botIndex from './src/plugins/bot-index';
import searchIndex from './src/plugins/search-index';
import csp from './src/plugins/csp';
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';


const config: Config = {
    title: 'The Modding Tavern',
    tagline: 'Play, host and mod A Township Tale',
    titleDelimiter: '-',
    favicon: 'img/favicon.ico',
    headTags: [{tagName: 'link', attributes: {rel: 'apple-touch-icon', href: '/img/apple-touch-icon.png'}}],

    // Served by Cloudflare (wrangler.jsonc). The old GitHub Pages address redirects here (pages-redirect/).
    url: 'https://docs.townshiptale.dev',
    baseUrl: '/',
    organizationName: 'ChatonIsHere',
    projectName: 'TavernDocs',
    trailingSlash: false,
    // The "wrong base URL" warning is an inline script, and the site always lives at its own domain's root.
    baseUrlIssueBanner: false,

    onBrokenLinks: 'throw',
    onBrokenAnchors: 'throw',
    markdown: {
        hooks: {
            onBrokenMarkdownLinks: 'throw',
            onBrokenMarkdownImages: 'throw',
        },
    },

    future: {
        v4: true,
        faster: true,
    },

    i18n: {
        defaultLocale: 'en',
        locales: ['en'],
    },

    presets: [
        [
            'classic',
            {
                docs: {
                    routeBasePath: '/',
                    sidebarPath: './sidebars.ts',
                    remarkPlugins: [apiLinks],
                    // The type reference pages (mod/game-api/types/<group>/<type>) stay out of the sidebar; the
                    // browser tables, the type index and the links in the guides lead to them.
                    async sidebarItemsGenerator({defaultSidebarItemsGenerator, ...args}) {
                        const isTypePage = (id: string) => /^mod\/(game-api|tavernlib-api)\/types\/[^/]+\//.test(id);
                        const prune = (items: any[]): any[] =>
                            items
                                .filter((i) => !(i.type === 'doc' && isTypePage(i.id)))
                                .map((i) => (i.type === 'category' ? {...i, items: prune(i.items)} : i))
                                .filter((i) => !(i.type === 'category' && i.items.length === 0 && !i.link));
                        return prune(await defaultSidebarItemsGenerator(args));
                    },
                    editUrl: 'https://github.com/ChatonIsHere/TavernDocs/edit/main/',
                },
                blog: false,
                theme: {
                    customCss: ['./src/css/custom.css', './src/css/chrome.css'],
                },
            } satisfies Preset.Options,
        ],
    ],

    // botIndex writes build/bot/*.json for the Discord bot (bot/); searchIndex builds the site search (build/pagefind).
    // csp writes the Content Security Policy into build/_headers.
    plugins: [botIndex, searchIndex, csp],

    themeConfig: {
        colorMode: {
            defaultMode: 'dark',
            disableSwitch: true,
            respectPrefersColorScheme: false,
        },
        // The brand, the links to the other Modding Tavern sites, Discord and GitHub are in the shared bar above
        // this navbar (src/theme/Navbar, src/components/TavernChrome.tsx).
        navbar: {
            items: [
                {type: 'docSidebar', sidebarId: 'play', position: 'left', label: 'Play'},
                {type: 'docSidebar', sidebarId: 'host', position: 'left', label: 'Host'},
                {
                    type: 'dropdown',
                    label: 'Mod',
                    position: 'left',
                    // Docusaurus lights the dropdown when one of these matches the page, and sidebar links have no path
                    // of their own to match, so each says which pages are its.
                    items: [
                        {type: 'docSidebar', sidebarId: 'mod', label: 'Guides', activeBaseRegex: '^/mod/(?!tavernlib-api/|game-api/)'},
                        {type: 'docSidebar', sidebarId: 'tavernlib', label: 'TavernLib API', activeBaseRegex: '^/mod/tavernlib-api/(?!types/)'},
                        {type: 'docSidebar', sidebarId: 'game', label: 'Game API', activeBaseRegex: '^/mod/game-api/(?!types/)'},
                        {type: 'doc', docId: 'mod/tavernlib-api/types/overview', label: 'TavernLib types', activeBaseRegex: '^/mod/tavernlib-api/types/'},
                        {type: 'doc', docId: 'mod/game-api/types/overview', label: 'Game types', activeBaseRegex: '^/mod/game-api/types/'},
                    ],
                },
                {type: 'docSidebar', sidebarId: 'help', position: 'left', label: 'Help'},
                {type: 'search', position: 'right'},
            ],
        },
        // The footer is the one every Modding Tavern site shares (src/theme/Footer).
        prism: {
            theme: prismThemes.vsDark,
            darkTheme: prismThemes.vsDark,
            additionalLanguages: ['bash', 'powershell', 'json', 'ini', 'csharp', 'python', 'docker'],
        },
    } satisfies Preset.ThemeConfig,
};

export default config;
