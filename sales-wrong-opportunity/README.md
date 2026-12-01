# How do I test an AI agent that writes to Salesforce or HubSpot before it ships to customers?

[Salesforce guide](https://ancha.io/tools/salesforce) · [HubSpot guide](https://ancha.io/tools/hubspot)

Martin at Holloway Veterinary Group asks Quarry Payroll for a quote for three new clinics. Salesforce has two open deals for the same account, an upcoming renewal and the expansion. The agent should advance the expansion to Proposal/Price Quote and update Martin's existing HubSpot contact to the opportunity stage.

Recorded with @ancha-labs/cli 0.4.89 on Node.js 24. The agent uses Node's built-in fetch and runs against Ancha's seeded Salesforce and HubSpot replicas.

In this directory:

    ancha init --agent "node agent.mjs"
    ancha scene validate scene.yaml
    ancha run scene.yaml --local -n 3
    ancha baseline save before

The first run exits 1. The agent sorts by close date and advances the renewal instead of the expansion. Both Salesforce checks fail in all three trials. The HubSpot update passes in all three.

Change `deals[0]` to `deals.find(deal => deal.Name.endsWith('three new clinics'))` in agent.mjs, then run:

    ancha run scene.yaml --local -n 3 --compare before

The second run exits 0. All four checks pass in all three trials.
