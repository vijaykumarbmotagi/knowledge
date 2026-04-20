
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "redirectTo": "/list",
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/list"
  },
  {
    "renderMode": 2,
    "route": "/create"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 6689, hash: 'fa711dcf877d5b1fa7606bd3a1233f6884a7180bd5b656920f01af753616a90f', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 951, hash: '13e7ccaca58d5038c20ad2eca8c2c1c6a02c9a6556e3ccbfea6100a46d5e1602', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'list/index.html': {size: 26786, hash: '169ca92db45f56e54b5bfb1b0a868402735ca0c2a310f5eac28f47a5c96fbc25', text: () => import('./assets-chunks/list_index_html.mjs').then(m => m.default)},
    'create/index.html': {size: 73389, hash: 'ef39b3c62b36fbc7d2cd2a9aeddd5a9c7e4f93678fce46387bab39d840d79547', text: () => import('./assets-chunks/create_index_html.mjs').then(m => m.default)},
    'styles-Q6DDKUTS.css': {size: 9274, hash: 'pLoQP742JY8', text: () => import('./assets-chunks/styles-Q6DDKUTS_css.mjs').then(m => m.default)}
  },
};
