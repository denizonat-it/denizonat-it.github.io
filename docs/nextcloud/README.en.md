# Nextcloud · Operations and recovery

[Deutsch](README.md) · [Synthetic lab views](../../site/media/screenshots/cloud-lab.html)

Can a team access the right content after a restore? A matching checksum establishes content integrity but says nothing about who can read the restored file. The proposed acceptance test therefore includes both an authorised reader and an account that must be refused access.

## Proposed architecture

![Client and services](../../site/media/projekte/cloud.svg)

~~~mermaid
flowchart LR
  C[Desktop or mobile client] -->|Private access and HTTPS| A[Nextcloud]
  A --> F[File volume]
  A --> D[PostgreSQL]
  A --> R[Redis for locking]
  J[Scheduler] --> A
  M[Aggregate metrics] --> G[Grafana]
~~~

The application, PostgreSQL and Redis share an internal container network. Only the authenticated web application should be reachable by clients. MariaDB is an alternative to PostgreSQL and requires a different driver and backup tools. This is a proposed design, not an inventory of a production system.

~~~mermaid
flowchart LR
  A[Files and configuration] --> S[Consistent recovery point]
  D[Database export] --> S
  S --> B[Separate backup]
  B --> T[New restore target]
  T --> H[Verify checksums]
  H --> P[Test access and permissions]
~~~

## Run the offline demonstration

1. Download the portfolio into a new directory. Open site/media/screenshots/cloud-lab.html and choose English.
2. The first view compares three synthetic objects and an altered control copy. The second view models an alert after two consecutive readings below 15 percent. No credentials or external resources are involved.
3. To build the complete site, run `python3 .github/scripts/build.py` from a clean checkout and open `_site/index.html`. This step does not require Docker.

## Prepare a separate installation

Use a fresh isolated Debian VM and Docker Compose. Do not reuse a production Docker context, storage, network or credentials.

1. Review the [official image instructions](https://github.com/nextcloud/docker). Choose compatible, pinned versions of the Apache image, PostgreSQL and Redis. Check image provenance and updates.
2. Create a dedicated Compose project with an internal network and new volumes for the application, files and SQL storage. Mount a lab-only database secret from a protected file outside version control.
3. Check `docker compose config --quiet` and `docker compose config --services`. Only start the lab after authorisation. Use a test client within the isolated network. No router changes or public ports are required.
4. Set up a fictional administrator, choose the PostgreSQL service by its internal name and create a restricted test account. Keep Redis internal.
5. Use `docker compose exec -T -u www-data app php occ status` and `docker compose exec -T -u www-data app php occ app:list` to verify installation state and available apps.

## Evidence and limits

**Verified locally.** A separate SQLite model restored three synthetic objects, checked their digests and detected an altered control copy. The Compose definition passed configuration validation.

**Pending.** Container startup, Nextcloud authentication, permissions, WebDAV, groupware, photo indexing, cross-device sync, certificate renewal and Grafana alert delivery require a dedicated environment. A full restore must cover database, applications, configuration and relevant encryption material as described in the [backup guide](https://docs.nextcloud.com/server/latest/admin_manual/maintenance/backup.html).

The illustrations and browser screenshots show custom simulations only. They contain no private photos or production information. The temporary browser-test artifact includes files ending in restore.png and monitor.png.
