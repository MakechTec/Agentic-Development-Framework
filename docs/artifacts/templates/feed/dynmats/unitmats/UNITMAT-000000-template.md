# UNITMAT-000000: Title of the unitary matrix #

* **Created At:** [YYYY-MM-DD]
* **Last Updated:** [YYYY-MM-DD]
* **Author(s):** [Name / Role]

----

## Summary ##

A summary to describe the purpose of the unitary matrix and the developments
related to it.

This matrix is used to validate isolated components, and flows, so the mocks are used
very often.

This matrix is more technical and minucious, so it may use logging and monitoring to validate internal
states or internal flows of the system.

## Test Matrix ##

| ID            | Title                                                                                      | Description                                                                                                                                           | Prerequisites            | Priority | Tag(s)          |
|---------------|--------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------|----------|-----------------|
| UNIT-TC-00001 | Controller generates the request and process the response from/to the Data Proxy Component | The controller gets the form data, it validates the data, then generates a valid request to the Data Proxy Component, finally it process the response | The controller and mocks | MEDIUM   | User Controller |

## Prerequisites ##

You have to follow the steps below to execute the tests in this unitary matrix:

1. Here you may describe the runtime dependencies e.g., SDK, libraries, or OS version.
2. Here you may describe the steps to set up the environment for testing.

## Execution Instructions ##

You have to follow the steps below to execute one or more tests in this unitary matrix:

1. Here you may describe the steps to execute the tests, including any commands or scripts to run.

You may use the following guides to enrich the content:

- [markdown-syntax-guide](../../guides/markdown-syntax-guide.md)
- [mermaid-diagramming-guide](../../guides/mermaid-diagramming-guide.md)