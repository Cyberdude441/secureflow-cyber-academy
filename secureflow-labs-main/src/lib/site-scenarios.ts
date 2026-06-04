// Provides a canonical list of scenarios available in the site (routes under /scenarios)
export const siteScenarios = [
  { id: 'blind', title: 'Blind' },
  { id: 'login-bypass', title: 'Login bypass' },
  { id: 'union', title: 'Union' },
  { id: 'xss', title: 'XSS' },
];

export function getSiteScenariosCount() {
  return siteScenarios.length;
}

export function getSiteScenarios() {
  return siteScenarios.slice();
}
