# Supabase setup

1. Open **SQL Editor** in the Supabase project.
2. Paste and run [`schema.sql`](schema.sql).
3. In **Authentication → Providers**, enable Email. Configure Google only if you want users to link a Gmail/Google account.
4. In **Authentication → URL Configuration**, add the deployed SaveTok URL to the allowed redirect URLs.
5. Send the project URL and the `anon`/publishable key to continue the frontend integration. Never share the `service_role` key.

The schema creates individual profiles, direct conversations, realtime messages, and a private `chat-media` bucket. Profile location is optional and visible to signed-in users when filled in. Gmail addresses are not stored in public profiles.

Chat media is limited to 50 MB per file and common image/video MIME types. Media paths must follow `conversation-id/user-id/file-name`; storage access is limited to conversation participants.
