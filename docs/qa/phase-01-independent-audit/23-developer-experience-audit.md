# Developer experience audit

A fresh environment reached a healthy WordPress instance using the documented pinned Compose definition, with the audit providing a separate project, generated secrets and an ephemeral port. The [starter build instructions](../../../themes/starter/README.md#build-and-inspect) led to the standalone archive and the validator lock installed in scratch.

The [infrastructure guide](../../../infrastructure/README.md#verify-and-reset) examples pass bare subcommands such as `core version` to the CLI service. The service uses an image default command, and Compose replaces that command when arguments are supplied. Use explicit `wp` in reproducible examples. The full documented clone-to-tests journey remains blocked because provisioning, verification commands and required harnesses are absent.
