# ACCMAT-000000: Title of the acceptance matrix #

* **Created At:** [YYYY-MM-DD]
* **Last Updated:** [YYYY-MM-DD]
* **Author(s):** [Name / Role]

----

## Summary ##

A summary to describe the general purpose of the acceptance matrix and the 
relationship to the expected outcomes given the features of the system, product,
or application.

This acceptance matrix is designed to validate the core functionalities of the system, ensuring
that all contracts are met regarding the expected behavior for the end-users.

This matrix should include all the relevant end-user common scenarios, common flows, and
most critical edge cases that are expected to be tested in the acceptance phase of the project.

This acceptance matrix will cover external services connections
to test real scenarios and not mocks. The goal is to validate the system in a more realistic way
and to ensure that the system behaves as expected in a production-like environment.

## Test Matrix ##

| ID           | Title                     | Description                                                                          | Prerequisites                                                  | Priority | Tag(s)              |
|--------------|---------------------------|--------------------------------------------------------------------------------------|----------------------------------------------------------------|----------|---------------------|
| ACC-TC-00001 | Smoke database connection | Running a select query to the database to test the connection is available, no mocks | Having the database connection information for the real server | High     | Database connection |

## Prerequisites ##

You have to follow the steps below to execute the tests in this acceptance matrix:

1. Here you may describe the runtime dependencies e.g., SDK, libraries, or OS version.
2. Here you may describe the steps to set up the environment for testing.

## Execution Instructions ##

You have to follow the steps below to execute one or more tests in this acceptance matrix:

1. Here you may describe the steps to execute the tests, including any commands or scripts to run.

You may use the following guides to enrich the content:

- [markdown-syntax-guide](../../guides/markdown-syntax-guide.md)
- [mermaid-diagramming-guide](../../guides/mermaid-diagramming-guide.md)