# Customer management with TanStack Query

A React and TypeScript customer directory using Ant Design v5, TanStack Query v5, Axios and JSON Server. Search, view, create, edit and delete fictional customers.

This project reuses the [previous project's Axios services](https://github.com/kaakshayalakshmi/react-customer-management-axios-neon/tree/main/src/services). All records are stored locally in [db.json](db.json). Use sample data only. This exercise has no sign-in or access controls.

## Run locally

Use Node.js 22.12 or newer. Open the project folder in two terminals.

1. In the first terminal, run `npm ci` once, then `npm run server`. Leave it running on port 3001.
2. In the second, run `npm run dev`. Open the local URL Vite prints, normally [localhost:5173/customers](http://localhost:5173/customers).
3. Run `npm run build` to check TypeScript and create a production build.

No database account or environment file is needed.

## Follow one edit

1. Select **Edit**. The detail query loads the customer by ID.
2. Select **Save customer**. The form validates the fields and calls the update mutation.
3. The existing customer service checks that the PAN belongs to no other customer. Axios sends a PUT request to JSON Server.
4. After success, the hook updates the cached detail and marks the list as stale. The directory requests the updated list when it opens. No browser reload is needed.

## Where the code lives

| File | Responsibility |
| --- | --- |
| [main.tsx](src/main.tsx) | Create a shared query client and wrap the app |
| [App.tsx](src/App.tsx) and [App.css](src/App.css) | Routes, theme and responsive layout |
| [components/CustomerList.tsx](src/components/CustomerList.tsx) | List, search, filter, pagination, refresh and delete confirmation |
| [components/CustomerForm.tsx](src/components/CustomerForm.tsx) | Validate input and submit create or edit requests |
| [components/CustomerView.tsx](src/components/CustomerView.tsx) | Read one customer for the details dialog or edit form |
| [hooks/useCustomers.ts](src/hooks/useCustomers.ts) | Two queries, three mutations and cache updates |
| [services/customerService.ts](src/services/customerService.ts) | Customer GET, POST, PUT and DELETE calls and duplicate PAN check |
| [services/api.ts](src/services/api.ts) | Shared Axios settings, headers, timeout and readable errors |
| [types/customer.ts](src/types/customer.ts) | Customer types and display IDs, such as C1001 for ID 1 |

## Ten concepts in this app

| Concept | Example |
| --- | --- |
| 1. Server state | Axios sends requests. TanStack Query keeps track of returned records. React state holds the search and filter choices. |
| 2. QueryClient | A single client stores the cache and retries a failed read once. |
| 3. QueryClientProvider | Makes that client available to every screen. |
| 4. useQuery | Reads the list with `getCustomers` and individual records with `getCustomer`. |
| 5. Query keys | `["customers"]` identifies the list. `["customer", 1]` identifies one record. |
| 6. Loading and errors | Ant Design shows spinners, disabled controls, alerts, Retry and feedback messages. |
| 7. useMutation | Calls `createCustomer`, `updateCustomer` or `deleteCustomer` after user actions. |
| 8. Invalidation | After a successful write, `invalidateQueries` marks the list stale. An active list refetches immediately. |
| 9. Caching | Reopening the same record within 30 seconds can reuse fresh data. This is a freshness window, not a timer that polls the server. |
| 10. Refetching | Click **Refresh** to fetch the current list even when its cache is fresh. |

## Practical checks

| Assignment steps | How to check |
| --- | --- |
| 1–3. Install, configure and provide TanStack Query | Run the setup above. Check the dependency in package.json and the provider in main.tsx. |
| 4–5. Read all customers and one customer | In the Network tab, open the directory and view C1001. Look for GET /customers and GET /customers/1. Close and reopen within 30 seconds to see cache reuse. |
| 6–9. Create, update, delete and invalidate | Add a fictional adult with a unique PAN such as TESTX1234Y. Edit the name, then delete the record. Check that each successful write is followed by a list request. |
| 10. Loading and errors | Slow the connection to see the spinner. Stop JSON Server and click Refresh. Restart the server and click Retry. |
| 11. Keep the service layer | Follow the imports from a component to useCustomers.ts, customerService.ts and api.ts. |
| 12. Verify existing operations | Search by name, PAN, ID or displayed code. Check both pages, filter by status, cancel a deletion and reload after saving. Try empty fields, an underage date, a duplicate PAN and an unknown ID. |
