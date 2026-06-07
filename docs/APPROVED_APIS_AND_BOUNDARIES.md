# Approved APIs and Boundaries

Original autopilot remains unchanged:
- /portfolio-runner
- /autonomous-command
- simulated proof-loop revenue

Real mode is separate:
- /real-dashboard
- /real-autopilot
- /real-ops
- /integrations
- /compliance

Approved channels:
- Gmail API: create drafts only until recipients are reviewed.
- Resend/Postmark: transactional or permission-based email only.
- Twilio: opted-in SMS only.
- Cash App/PayPal/Venmo/Zelle: manual payment proof required.

Do not count money as real until payment proof is recorded.
