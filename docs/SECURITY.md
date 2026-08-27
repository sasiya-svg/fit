# Security and privacy operations

- Deploy `firestore.rules` and `storage.rules` before inviting any non-principal account.
- Treat Firebase web configuration as public application identification. Authorization comes from Authentication plus Rules—not obscurity.
- Never commit `.env`, service-account JSON, webhook secrets, real photos, medical documents or the principal's CV.
- Firebase Storage permits supported image/PDF types up to 15 MB, checks principal metadata and denies all unknown paths.
- Use App Check for abuse reduction in production, while remembering it does not replace access rules.
- Keep specialist access documents minimal and revoke them immediately when consent changes.
- Export data before account deletion. Delete private Storage objects, then principal subcollections, the principal document and finally the Auth user after recent reauthentication.
- Schedule Firestore managed exports and copy Storage objects to a separate protected backup project/bucket. Test restoration at least quarterly.
- Enable alerting for denied-request spikes and review append-only audit records.

Medical guardrails are product requirements: no diagnosis, medication changes, unsafe weight cuts, photo-derived health claims, attractiveness scoring or blood-type diets.
