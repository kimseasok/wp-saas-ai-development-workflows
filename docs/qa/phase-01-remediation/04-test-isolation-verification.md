# Test isolation verification

The wrapper generates a new Compose project and checks for existing resources before startup. It verifies that the WordPress and database containers mount the requested project's volumes before test writes. The developer project uses a different fixed name. Restart checks compare installation marker, fixture ID, and stored content, and cleanup targets only the generated scope. [Implementation](../../../scripts/dev/site.sh)

In the verified run the fixture ID, metadata marker and edited excerpt were identical after restart and repeat initialization. Published ports were restricted to loopback and the database had no host publication in the Compose definition. The existing `wp-saas-phase01` and `wp-saas-phase01-qa` projects were outside the command's target.
