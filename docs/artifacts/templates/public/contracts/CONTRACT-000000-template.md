# CONTRACT-000000: External System Interface Specification (ISIS) Template #

* **Created At:** [YYYY-MM-DD]
* **Last Updated:** [YYYY-MM-DD]
* **Author(s):** [Name / Role]

----

**System Integration Overview**

* **Target Endpoint**: External Data Ingestion Gateway (`v2.1`)
* **Purpose**: Interface contract for external systems pushing transaction event data to our boundary.
* **Sandbox Base URL**: `[https://sandbox-api.example.com/v2](https://sandbox-api.example.com/v2)`
* **Production Base URL**: `[https://api.example.com/v2](https://api.example.com/v2)`

**1. Security & Authentication Policy**
External systems connect via HTTPS using OAuth 2.0 Client Credentials or Bearer Tokens. Internal databases, microservices, and network topologies are fully encapsulated behind the API gateway.

* **Header Key**: `Authorization`
* **Value Format**: `Bearer <JWT_TOKEN>`
* **Token Issuer Endpoint**: `POST [https://auth.example.com/oauth/v2/token](https://auth.example.com/oauth/v2/token)`
* **Network Constraint**: Static egress IPs of the external system must be whitelisted prior to staging.

**2. Request Contract Specification**
All requests must be submitted as JSON over UTF-8 and include mandatory tracing headers.

| Header Name | Type | Required | Example Value |
| --- | --- | --- | --- |
| `Content-Type` | String | Yes | `application/json` |
| `X-Correlation-ID` | UUID | Yes | `9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d` |
| `X-Client-ID` | String | Yes | `EXT_PARTNER_SYS_01` |
| `X-Idempotency-Key` | UUID | Yes | `e4e8c1b2-7a3f-4e12-8c01-3b918f0231aa` |

**Mock Request Payload (`POST /v2/events/ingest`)**:

```json
{
  "externalEventId": "EVT-884920",
  "eventTimestamp": "2026-08-25T18:15:00Z",
  "accountReference": "ACC-77410",
  "transactionAmount": 1450.00,
  "currency": "USD",
  "metadata": {
    "channel": "API_PARTNER",
    "regionCode": "US-EAST"
  }
}

```

**3. Response Schema & HTTP Status Codes**
External components must evaluate standard HTTP status codes and handle responses according to the contract definitions below.

| Status Code | Description | Handling Instruction |
| --- | --- | --- |
| `201 Created` | Event successfully ingested. | Store `systemAckId` for audit logging. |
| `400 Bad Request` | Payload failure or invalid field. | Do not auto-retry; inspect payload against schema. |
| `401 Unauthorized` | Invalid/expired JWT token. | Re-authenticate at `/oauth/v2/token` and retry. |
| `429 Too Many Requests` | Rate limit quota exceeded. | Back off using exponential jitter (Max 5 req/sec). |

**Mock Success Response (`201 Created`)**:

```json
{
  "status": "SUCCESS",
  "statusCode": 201,
  "externalEventId": "EVT-884920",
  "systemAckId": "ACK-SYS-9938102",
  "receivedAt": "2026-08-25T18:15:01Z"
}

```

**Mock Error Response (`400 Bad Request`)**:

```json
{
  "status": "ERROR",
  "statusCode": 400,
  "errorCode": "ERR_INVALID_CURRENCY",
  "message": "Currency code 'USDD' is not supported.",
  "timestamp": "2026-08-25T18:15:01Z"
}

```

**4. Rate Limits & Reliability Policies**

* **Throttling**: 50 requests per second (RPS) sustained; peak burst capability up to 75 RPS.
* **Timeout Threshold**: Connections automatically time out after 5000ms.
* **Retry Policy**: Use exponential backoff with random jitter for status codes `502`, `503`, and `504`.