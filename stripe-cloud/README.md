# How do I run a Stripe agent test in Ancha Cloud?

[Stripe guide](https://ancha.io/tools/stripe)

Run the [duplicate-refund example](../stripe-duplicate-refund) in your Ancha workspace. Each trial starts with a fresh copy of the seeded Stripe account. The agent uses the Stripe connection Ancha provides for the trial.

Recorded with @ancha-labs/cli 0.4.89 on Node.js 24. Install the CLI and sign in:

    npm install -g @ancha-labs/cli@0.4.89
    ancha login

Approve the CLI sign-in in your browser. From the root of this repository, initialize the Stripe example and run it three times:

    cd stripe-duplicate-refund
    ancha init --agent "node agent.mjs"
    ancha run scene.yaml --on cloud -n 3

The first run exits 1. All three trials find refunds and then attempt a second refund on Laura's payment. Open the run link printed by the CLI to see the report in your workspace. You can also set `run_id` to the run ID printed by the CLI and view the report in the terminal:

    ancha report "$run_id"

In `agent.mjs`, change `'refunds?limit=1'` to `` `refunds?payment_intent=${payment.id}` ``. Run the cloud command again. It exits 0. All three trials find the earlier refund and leave the payment alone. The CLI prints the link to the new report.
