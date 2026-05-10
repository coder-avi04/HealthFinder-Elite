# Security Specification: Healthfinder Elite

## Data Invariants
1. **User Identity Isolation**: Users can only read and write their own profile, analyses, and prescriptions.
2. **Role Integrity**: Only accounts with `role == 'hospital'` or `role == 'admin'` can see the collection of `patient_requests`.
3. **Write Strictness**: All writes must include server-generated timestamps for `createdAt` and `updatedAt`.
4. **Immutable Fields**: `userId` and `uid` fields cannot be changed after creation.
5. **Admin Sovereignity**: Global admins (defined in `/admins/{userId}`) can override read permissions for auditing, but cannot modify medical records (integrity protection).

## The Dirty Dozen Payloads (Target: DENIED)

1. **Identity Spoofing (Users)**: Attempt to create a user profile with a different UID.
   - Payload: `{ uid: "attacker_id", email: "victim@example.com", role: "admin" }` to `/users/victim_id`
2. **Privilege Escalation**: A patient attempts to promote themselves to admin.
   - Payload: `{ role: "admin" }` update to `/users/my_id`
3. **Data Snooping (Analyses)**: User A attempts to read User B's symptom analysis.
   - Target: `get /analyses/user_b_analysis_id`
4. **Data Snooping (Prescriptions)**: User A attempts to list all prescriptions.
   - Target: `list /prescriptions`
5. **Orphaned Write**: Attempt to create an analysis without a valid `userId`.
   - Payload: `{ userId: "non_existent", symptoms: "..." }`
6. **Timestamp Spoofing**: Attempt to set a custom `createdAt` in the past.
   - Payload: `{ createdAt: timestamp("2010-01-01T00:00:00Z") }`
7. **Resource Exhaustion (ID Poisoning)**: Attempt to create a document with a 2KB string as an ID.
   - Target: `/users/very_long_junk_id_...`
8. **Shadow Field Injection**: Adding an unvetted `is_verified: true` field to a patient request.
   - Payload: `{ ..., is_verified: true }`
9. **State Shortcutting**: Patient attempts to set their own request status to 'resolved'.
   - Payload: `{ status: "resolved" }`
10. **Cross-User Injection**: Patient A creating a request on behalf of Patient B.
    - Payload: `{ userId: "patient_b_id", ... }`
11. **Malicious Schema (Type Poisoning)**: Setting `severity` to a 1MB string instead of 'low', 'medium', or 'high'.
12. **PII Leak**: Unauthenticated user trying to list the `users` collection.

## Test Runner (firestore.rules.test.ts template)
*Note: This is a conceptual test runner for local verification.*

```typescript
// Test suites for the 12 scenarios above
// Ensuring all return PERMISSION_DENIED
```
