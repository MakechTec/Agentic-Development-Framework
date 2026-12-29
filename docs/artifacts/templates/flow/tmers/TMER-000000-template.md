# TMER-000000: Title of the test matrix execution record #

* **Related Test Matrix:** [Test Matrix ID]
* **Type of Execution:** [Manual|Automated]
* **Type of Test:** [Acceptance|Integration|Performance|Security|Regression]
* **Executed By:** [Tester Name]
* **Environment:** [Environment Details]
* **Implementation Status:** [Planned | In Progress | Completed | Blocked | Discarded]
* **Created At:** [YYYY-MM-DD]
* **Last Updated:** [YYYY-MM-DD]
* **Author(s):** [Name / Role]

----

## Execution Summary ##

The following table (mock data) summarizes the execution results, then the next pie chart shows the
distribution of test results.

| Failed | Not Executed | Success | Total |
|--------|--------------|---------|-------|
| 2      | 2            | 6       | 10    |

```mermaid
pie title Test Execution Results
    "Failed" : 2
    "Not Executed" : 2
    "Success" : 6
```

## Detailed Test Results ##

Here is a detailed breakdown of each test case (mock data), including its ID, title, priority, component, and result.

| ID           | Title                              | Priority | Component           | Result       |
|--------------|------------------------------------|----------|---------------------|--------------|
| ACC-TC-00001 | Smoke database connection          | High     | Database connection | FAILED       |
| ACC-TC-00002 | Validate expired session handling  | High     | Authentication      | FAILED       |
| ACC-TC-00003 | Verify email notification template | Medium   | Notifications       | NOT EXECUTED |
| ACC-TC-00004 | Check mobile layout                | Medium   | User interface      | NOT EXECUTED |
| ACC-TC-00005 | Create a new team                  | High     | Team management     | SUCCESS      |
| ACC-TC-00006 | Update team details                | Medium   | Team management     | SUCCESS      |
| ACC-TC-00007 | Remove a team member               | High     | Team management     | SUCCESS      |
| ACC-TC-00008 | Search for an existing user        | Low      | User management     | SUCCESS      |
| ACC-TC-00009 | Export team membership list        | Low      | Reporting           | SUCCESS      |
| ACC-TC-00010 | Sign out from the application      | Medium   | Authentication      | SUCCESS      |

## Failure Analysis ##

The following chart shows the number of failed tests (mock data) for every component. Components with
no `FAILED` results are shown with a value of zero.

```mermaid
xychart-beta
    title "Failures by Component"
    x-axis ["DB", "AUTH", "NOTIF", "UI", "TEAM", "USER", "REPORT"]
    y-axis "Number of failures" 0 --> 2
    bar [1, 1, 0, 0, 0, 0, 0]
```

**Component legend:** `DB` = Database connection · `AUTH` = Authentication ·
`NOTIF` = Notifications · `UI` = User interface · `TEAM` = Team management ·
`USER` = User management · `REPORT` = Reporting

You may use the following guides to enrich the content:

- [markdown-syntax-guide](../../guides/markdown-syntax-guide.md)
- [mermaid-diagramming-guide](../../guides/mermaid-diagramming-guide.md)