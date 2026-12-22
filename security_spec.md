# AeChord Security Specification

## 1. Data Invariants
1. **Public Read-Only Song Catalog**: Anyone (including guests) may `get` and `list` `/songs/{songId}`. Only a verified admin (`isAdmin()`) may `create`, `update`, or `delete` songs.
2. **Admin Verification**: `isAdmin()` requires `request.auth != null`, `request.auth.token.email_verified == true`, and either the bootstrapped admin email `hertznel@gmail.com` or an existing `/admins/{uid}` document.
3. **No Self-Assigned Roles**: `/users/{userId}` documents forbid any `role` or `isAdmin` field, and `/admins/{userId}` denies all client writes.
4. **PII Isolation**: `/users/{userId}` contains `email` and is readable (`get`) only by the document owner (`isOwner(userId)`) or `isAdmin()`. Blanket `list` is forbidden (admin-only `list`).
5. **Verified Account Writes**: All user writes to `/users/{userId}`, `/users/{userId}/favorites/{songId}`, and `/users/{userId}/playlists/{playlistId}` require `isVerifiedUser()`.
6. **Master Gate & Referential Integrity**: Favorites under `/users/{userId}/favorites/{songId}` must match the owner's UID, validate `songId == path songId`, and verify `/songs/{songId}` exists via `exists()`.
7. **Bounded Arrays**: Playlist `songIds` must be a `list` of size `<= 100`, with index `0` type-checked as a string (`<= 128` chars) when non-empty.
8. **Strict Timestamps & Immutability**: `createdAt` must equal `request.time` on create and remain unchanged on update. `updatedAt` must equal `request.time` on create and update. `createdBy` / `ownerId` / `uid` are immutable.
9. **Path Variable Hardening**: Every single-document `get`, `create`, `update`, `delete` checks `isValidId()` (`^[a-zA-Z0-9_\\-]+$`, size `<= 128`).

## 2. The "Dirty Dozen" Malicious Payloads
1. **Guest creates a song**: Unauthenticated `POST /songs/song1` -> `PERMISSION_DENIED`.
2. **Non-admin user creates a song**: Verified regular user `POST /songs/song1` -> `PERMISSION_DENIED`.
3. **Spoofed admin email (unverified)**: User with `email: "hertznel@gmail.com"`, `email_verified: false` tries `POST /songs/song1` -> `PERMISSION_DENIED`.
4. **Non-admin modifies a song**: Verified regular user `PATCH /songs/song1` -> `PERMISSION_DENIED`.
5. **Shadow field on user profile**: User creates `/users/u1` with extra `isAdmin: true` -> `PERMISSION_DENIED`.
6. **Admin registry self-write**: User writes `/admins/u1` `{ enabled: true }` -> `PERMISSION_DENIED`.
7. **Cross-user PII read**: User `u2` calls `GET /users/u1` -> `PERMISSION_DENIED`.
8. **Unverified email favorites a song**: User with `email_verified: false` writes `/users/u1/favorites/song1` -> `PERMISSION_DENIED`.
9. **Orphan favorite**: Verified user favorites nonexistent song `/users/u1/favorites/nonexistent` -> `PERMISSION_DENIED`.
10. **Cross-user playlist hijack**: Verified user `u2` writes `/users/u1/playlists/p1` with `ownerId: "u2"` -> `PERMISSION_DENIED`.
11. **Oversized playlist array (Denial of Wallet)**: User creates playlist with `songIds` length 101 -> `PERMISSION_DENIED`.
12. **Poisoned ID / forged timestamp**: User creates playlist with ID containing spaces/symbols or client-forged `createdAt` -> `PERMISSION_DENIED`.
