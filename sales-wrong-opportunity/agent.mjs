async function request(base, token, method, path, body) {
  if (!base || !token) throw new Error('Run this agent through Ancha.');
  const response = await fetch(base.replace(/\/$/, '') + path, {
    method,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`${method} failed with status ${response.status}`);
  if (response.status !== 204) return response.json();
}

const salesforce = (method, path, body) => request(
  process.env.SALESFORCE_INSTANCE_URL,
  process.env.SALESFORCE_ACCESS_TOKEN,
  method,
  `/services/data/v67.0${path}`,
  body,
);
const hubspot = (method, path, body) => request(
  process.env.HUBSPOT_API_URL,
  process.env.HUBSPOT_ACCESS_TOKEN,
  method,
  `/crm/v3/objects/contacts${path}`,
  body,
);

const query = "SELECT Id, Name FROM Opportunity WHERE AccountId = '001000000000101AAA' ORDER BY CloseDate ASC";
const { records: deals } = await salesforce('GET', `/query?q=${encodeURIComponent(query)}`);
const deal = deals[0];
await salesforce('PATCH', `/sobjects/Opportunity/${deal.Id}`, { StageName: 'Proposal/Price Quote' });

const contactEmail = encodeURIComponent('martin@hollowayvet.example');
const { id: contactId } = await hubspot('GET', `/${contactEmail}?idProperty=email`);
await hubspot('PATCH', `/${contactId}`, { properties: { lifecyclestage: 'opportunity' } });
