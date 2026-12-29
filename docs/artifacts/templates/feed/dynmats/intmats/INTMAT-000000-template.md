# INTMAT-000000: Title of the integration matrix #

* **Created At:** [YYYY-MM-DD]
* **Last Updated:** [YYYY-MM-DD]
* **Author(s):** [Name / Role]

----

## Summary ##

A summary to describe the purpose of the integration matrix and the developments
related to it.

The integration matrix is designed to validate one or more developments working with
the whole system and existing features. 

This matrix should include all the scenarios related to the development(s) with most common
and edge cases.

This matrix is more technical and minucious, so it may use logging and monitoring to validate internal
states or internal flows of the system.



## Test Matrix ##

| ID           | Title                                           | Description                                                                                                     | Prerequisites                                                                                                                             | Priority | Tag(s)                          |
|--------------|-------------------------------------------------|-----------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------|----------|---------------------------------|
| INT-TC-00001 | Controller data request to data proxy component | The controller request to the data proxy information about the logged user, then all the data flow is validated | Having the database connection information for the real server, having the data proxy component available, having the controller prepared | MEDIUM   | Database Proxy, User Controller |

## Prerequisites ##

You have to follow the steps below to execute the tests in this integration matrix:

1. Here you may describe the runtime dependencies e.g., SDK, libraries, or OS version.
2. Here you may describe the steps to set up the environment for testing.

## Execution Instructions ##

You have to follow the steps below to execute one or more tests in this integration matrix:

1. Here you may describe the steps to execute the tests, including any commands or scripts to run.

You may use the following guides to enrich the content:

- [markdown-syntax-guide](../../guides/markdown-syntax-guide.md)
- [mermaid-diagramming-guide](../../guides/mermaid-diagramming-guide.md)