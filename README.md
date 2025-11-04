# TigerBeetle Dashboard

A modern, feature-rich dashboard for managing TigerBeetle accounts and transfers.

## Features

- **Accounts Management**: Create, view, and manage accounts with real-time balance tracking
- **Transfers Management**: Create and monitor transfers between accounts
- **Pending Transfers**: Review and approve/void pending transfers
- **Utilities**:
  - ID Generator: Generate cryptographically secure 128-bit IDs
  - Data Export: Export accounts and transfers to JSON or CSV
  - System Health: Monitor API connectivity and response times

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **UI**: React 18, Tailwind CSS, shadcn/ui
- **State Management**: TanStack Query, Zustand
- **Forms**: React Hook Form with Zod validation
- **API Client**: Axios
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18+ installed
- TigerBeetle API running (default: http://localhost:8080)

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your API URL

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

### Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

### Docker Deployment

```bash
# Build Docker image
docker build -f docker/Dockerfile -t tigerbeetle-dashboard .

# Run with Docker Compose
docker-compose up -d
```

## Project Structure

```
src/
├── app/                      # Next.js pages and routes
│   ├── (dashboard)/          # Dashboard layout group
│   │   ├── dashboard/        # Dashboard pages
│   │   │   ├── accounts/     # Accounts pages
│   │   │   ├── transfers/    # Transfers pages
│   │   │   └── utilities/    # Utility pages
│   │   └── layout.tsx        # Dashboard layout
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── providers.tsx         # React Query provider
├── components/
│   ├── ui/                   # shadcn/ui components
│   ├── layout/               # Layout components
│   ├── accounts/             # Account-specific components
│   └── transfers/            # Transfer-specific components
├── lib/
│   ├── api/                  # API clients
│   ├── hooks/                # React Query hooks
│   ├── stores/               # Zustand stores
│   └── utils/                # Utility functions
└── types/                    # TypeScript types
```

## Configuration

### Environment Variables

- `NEXT_PUBLIC_API_URL`: TigerBeetle REST API URL (default: http://localhost:8080/api/v1)
- `NODE_ENV`: Environment (development/production)

### API Integration

The dashboard expects a TigerBeetle REST API with the following endpoints:

- `GET /accounts` - List accounts
- `POST /accounts` - Create accounts
- `GET /accounts/:id` - Get account details
- `GET /transfers` - List transfers
- `POST /transfers` - Create transfers
- `POST /transfers/:id/post` - Post pending transfer
- `POST /transfers/:id/void` - Void pending transfer

## Development

```bash
# Run development server with hot reload
npm run dev

# Run linter
npm run lint

# Build for production
npm run build
```

## Features in Detail

### Accounts
- Create accounts with custom or auto-generated IDs
- View account balances (debits, credits, net balance)
- Track account history and transfers
- Search and filter accounts

### Transfers
- Create transfers between accounts
- View transfer history
- Manage pending transfers (post/void)
- Track transfer status and details

### Utilities
- **ID Generator**: Generate secure UUIDs for accounts/transfers
- **Export**: Download data as JSON or CSV
- **Health Check**: Monitor API connectivity and performance

## License

MIT

## Support

For issues and questions, please refer to the project documentation or create an issue in the repository.
