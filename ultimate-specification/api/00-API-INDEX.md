# TigerBeetle REST API - Documentation Index

> **Complete API Reference** - OpenAPI 3.0 Specification

---

## Quick Navigation

### Core Documentation
- [API Overview & Features](01-API-OVERVIEW.md) - Introduction, features, versioning
- [Authentication & Security](02-AUTHENTICATION.md) - Bearer tokens, rate limiting
- [Request/Response Format](03-REQUEST-RESPONSE.md) - Headers, body format, errors
- [Schemas & Models](04-SCHEMAS.md) - Account, Transfer, Error models
- [Accounts API](05-ACCOUNTS-API.md) - 7 account endpoints
- [Transfers API](06-TRANSFERS-API.md) - 11 transfer endpoints
- [Utilities API](07-UTILITIES-API.md) - 4 utility endpoints
- [Query & Filters](08-QUERY-FILTERS.md) - MongoDB-style filtering, pagination
- [Examples & Tutorials](09-EXAMPLES.md) - Common use cases with code

### Full Specification
- [openapi-spec-v4.0.0.json](../openapi-spec-v4.0.0.json) - Complete OpenAPI 3.0 spec (4,183 lines)

---

## API Summary

| Category | Endpoints | Description |
|----------|-----------|-------------|
| **Accounts** | 7 | Create, read, update, query accounts |
| **Transfers** | 11 | Simple, multi, pending transfers |
| **Utilities** | 4 | Health, ID generation, export |
| **Total** | **22** | Complete REST API |

---

## Quick Start

### Base URL
```
Production: https://your-domain.com/api/v1
Development: http://localhost:3001/api/v1
```

### Authentication
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  https://your-domain.com/api/v1/accounts
```

### Create Account (Example)
```bash
POST /api/v1/accounts
Content-Type: application/json

[{
  "ledger": 1,
  "code": 100,
  "flags": []
}]
```

---

## Endpoints by Category

### Accounts (7 endpoints)
- `POST /accounts` - Create accounts (batch)
- `GET /accounts` - List/query accounts
- `GET /accounts/:id` - Get single account
- `POST /accounts/lookup` - Lookup multiple accounts by IDs
- `GET /accounts/:id/transfers` - Get account transfers
- `GET /accounts/:id/balances` - Get account balance history
- `POST /accounts/:id/close` - Close account

### Transfers (11 endpoints)
- `POST /transfers` - Create transfers (batch)
- `GET /transfers` - List/query transfers
- `GET /transfers/:id` - Get single transfer
- `POST /transfers/lookup` - Lookup multiple transfers
- `POST /transfers/pending` - Get pending transfers
- `POST /transfers/post` - Complete pending transfers
- `POST /transfers/void` - Cancel pending transfers
- `POST /multi-transfers/multi-debit` - Multiple sources → one destination
- `POST /multi-transfers/multi-credit` - One source → multiple destinations
- `POST /multi-transfers/multi-debit-credit` - Many-to-many transfers
- `GET /transfers/:id/linked` - Get linked transfers

### Utilities (4 endpoints)
- `GET /health` - System health check
- `GET /healthz` - Liveness probe
- `GET /readyz` - Readiness probe
- `POST /utilities/generate-ids` - Generate TigerBeetle IDs

---

## Features

### Native TigerBeetle Features
- ✅ Idempotency via client-provided IDs
- ✅ Two-phase transfers (pending → post/void)
- ✅ Linked transfers (atomic multi-transfer)
- ✅ Account balance constraints
- ✅ Historical transaction imports

### API Features
- ✅ Batch operations (up to 1,000 items)
- ✅ MongoDB-style query filters
- ✅ Pagination with `has_more` indicator
- ✅ Field selection & sorting
- ✅ ETags for caching
- ✅ Rate limiting
- ✅ Request tracing

---

## Common Use Cases

### 1. Simple Transfer
```javascript
POST /api/v1/transfers

[{
  "debit_account_id": "100...001",
  "credit_account_id": "200...002",
  "amount": "1000000",
  "ledger": 1,
  "code": 1
}]
```

### 2. Pending Transfer (Two-Phase)
```javascript
// Phase 1: Create pending
POST /api/v1/transfers
[{
  "debit_account_id": "100...001",
  "credit_account_id": "200...002",
  "amount": "1000000",
  "ledger": 1,
  "code": 1,
  "flags": ["pending"],
  "timeout": 3600
}]

// Phase 2: Complete or void
POST /api/v1/transfers/post
[{ "id": "pending_transfer_id" }]
```

### 3. Multi-Credit (Payroll)
```javascript
POST /api/v1/multi-transfers/multi-credit

{
  "debit_account_id": "company_account",
  "credit_transfers": [
    { "credit_account_id": "employee_1", "amount": "200000" },
    { "credit_account_id": "employee_2", "amount": "150000" }
  ],
  "ledger": 1,
  "code": 1
}
```

---

## Error Handling

All errors follow RFC 7807 Problem Details format:

```json
{
  "type": "https://api.tigerbeetle.com/errors/invalid-request",
  "title": "Invalid Request",
  "status": 400,
  "detail": "Amount exceeds maximum value",
  "instance": "/api/v1/transfers",
  "request_id": "req_abc123",
  "timestamp": "2024-10-25T19:00:00Z"
}
```

**Common Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `409` - Conflict (duplicate ID)
- `422` - Unprocessable Entity
- `429` - Rate Limit Exceeded
- `500` - Internal Server Error

---

## Query Operators

### Comparison
- `$eq`, `$ne` - Equal, not equal
- `$gt`, `$gte` - Greater than, greater than or equal
- `$lt`, `$lte` - Less than, less than or equal

### Arrays
- `$in` - In array
- `$nin` - Not in array

### Example
```
GET /api/v1/accounts?credits_posted[$gte]=1000&ledger[$in]=1,2,3
```

---

## Pagination

```
GET /api/v1/accounts?page=2&limit=50&sort=-timestamp

Response:
{
  "data": [...],
  "count": 50,
  "total": 150,
  "has_more": true,
  "page": 2
}
```

---

## Idempotency

TigerBeetle handles idempotency natively via client-provided IDs:

- **First request**: Creates resource, returns `201 Created`
- **Duplicate (same ID + data)**: Returns `200 OK` with `X-Idempotent-Replay: true`
- **Same ID, different data**: Returns `409 Conflict`

**IDs are permanent** - no expiration.

---

## Rate Limiting

Default: **10,000 requests per 60 seconds**

Headers:
```
X-RateLimit-Limit: 10000
X-RateLimit-Remaining: 9995
X-RateLimit-Reset: 1635174000
```

When exceeded:
```
429 Too Many Requests
Retry-After: 30
```

---

## Versioning

**Current Version**: v1

**URL Format**: `/api/v1/*`

**Breaking changes** → new major version (`/api/v2`)
**Non-breaking changes** → same version (backward compatible)

---

## SDKs & Tools

### Official SDKs
- Node.js: `tigerbeetle-node`
- Go: `tigerbeetle-go`
- Java: `tigerbeetle-java`
- .NET: `tigerbeetle-dotnet`

### API Clients
- cURL: Command line
- Postman: Collection available
- Insomnia: Workspace available
- HTTPie: Modern CLI

### Testing
- OpenAPI spec for validation
- Swagger UI for interactive testing
- Postman collection for automated testing

---

## File Organization

```
api/
├── 00-API-INDEX.md                 ⭐ START HERE
├── 01-API-OVERVIEW.md              Introduction & features
├── 02-AUTHENTICATION.md            Auth & security
├── 03-REQUEST-RESPONSE.md          Request/response format
├── 04-SCHEMAS.md                   Data models
├── 05-ACCOUNTS-API.md              Account endpoints (7)
├── 06-TRANSFERS-API.md             Transfer endpoints (11)
├── 07-UTILITIES-API.md             Utility endpoints (4)
├── 08-QUERY-FILTERS.md             Advanced querying
└── 09-EXAMPLES.md                  Code examples

../openapi-spec-v4.0.0.json         Complete OpenAPI spec
```

---

## Standards & Specifications

- **OpenAPI**: 3.0.0
- **HTTP**: HTTP/1.1, HTTP/2 ready
- **JSON**: RFC 8259
- **Error Format**: RFC 7807 (Problem Details)
- **Authentication**: Bearer token (RFC 6750)
- **REST**: RESTful principles
- **Idempotency**: Client-provided IDs

---

## Support & Resources

### Documentation
- **API Docs**: This index
- **Design Specs**: `../design/11-API-MAPPING.md`
- **OpenAPI Spec**: `../openapi-spec-v4.0.0.json`
- **TigerBeetle Docs**: https://docs.tigerbeetle.com

### Tools
- **Swagger UI**: `/api-docs` (when API running)
- **Postman Collection**: `scripts/generate-postman-collection.js`
- **Insomnia Workspace**: `scripts/generate-insomnia-workspace.js`

### Testing
- **Health Check**: `GET /api/v1/health`
- **API Version**: Check response headers
- **Rate Limits**: Monitor `X-RateLimit-*` headers

---

**Version**: v4.0.0
**Last Updated**: October 25, 2024
**OpenAPI Version**: 3.0.0
**Status**: Production Ready ✅
