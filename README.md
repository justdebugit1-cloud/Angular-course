# ShopEasy: Angular Course Project

ShopEasy is a small online shop built step by step during the course. The frontend is **Angular 22** with **NgRx**, and the backend is an **ASP.NET Core (.NET 10)** API with a **MySQL** database.

## Features

- Product list with category filters and price sorting
- Product detail page
- Shopping cart that is still there after a page refresh
- Checkout form with validation
- Route guard that blocks checkout when the cart is empty
- Order history
- Stock levels that go down when an order is placed

## Course modules

Each module has its own branch, so you can start from any point in the course.

| Branch | What you learn | Needs the API? |
| --- | --- | --- |
| `01-setup` | Creating the project | No |
| `02-component` | Components: the product card | No |
| `03-Signals` | Signals and the product list | No |
| `04-Routing` | Routing, services and guards | No |
| `06-http-dotnet` | Forms, HTTP and the .NET API | Yes |
| `07-ngrx` | State management with NgRx (complete app) | Yes |

## Prerequisites

| Tool | Version | Needed for |
| --- | --- | --- |
| [Git](https://git-scm.com/downloads) | Any recent version | Downloading the code |
| [Node.js](https://nodejs.org/) | 22.22.3+, 24.15+ or 26+ | Frontend |
| [.NET SDK](https://dotnet.microsoft.com/download) | 10.0 or later, with the .NET 10 runtime | Backend |
| [MySQL Server](https://dev.mysql.com/downloads/mysql/) | 8.0 or later | Backend |

You don't need to install the Angular CLI globally. The project includes it.

## Download

Clone the complete app:

```bash
git clone -b 07-ngrx https://github.com/justdebugit1-cloud/Angular-course.git
cd Angular-course
```

No Git? On the GitHub page, pick a branch, then choose **Code → Download ZIP** and extract it.

To move to another module:

```bash
git switch 03-Signals
npm install
```

## Install and run

### 1. Backend (branches `06-http-dotnet` and `07-ngrx`)

The API is in a separate repository, [ShopApi](https://github.com/justdebugit1-cloud/ShopApi). Clone it **outside** the `Angular-course` folder:

```bash
git clone https://github.com/justdebugit1-cloud/ShopApi.git
cd ShopApi
```

Make sure MySQL is running. Then save your connection string, replacing `YOUR_PASSWORD` with your MySQL password:

```bash
dotnet user-secrets set "ConnectionStrings:Default" "server=localhost;port=3306;database=shopeasy;user=root;password=YOUR_PASSWORD"
```

User secrets stay on your computer and are never committed to Git.

Install the Entity Framework tool (once per computer), create the database and start the API:

```bash
dotnet tool install --global dotnet-ef --version "9.*"
dotnet ef database update
dotnet run
```

The database is created with four sample products. The API runs at `http://localhost:5003`. To check it, open <http://localhost:5003/api/products>.

### 2. Frontend

In a second terminal, from the `Angular-course` folder:

```bash
npm install
npm start
```

Open <http://localhost:4200>. Keep the API running while you use the app.

## API endpoints

| Method | URL | Description |
| --- | --- | --- |
| GET | `/api/products` | All products |
| GET | `/api/products/{id}` | One product |
| GET | `/api/orders` | All orders, newest first |
| POST | `/api/orders` | Place an order |

## Project structure

```text
src/
├── app/
│   ├── core/        HTTP error interceptor
│   ├── features/    products, cart, checkout, orders
│   ├── shared/      not-found page
│   └── store/       NgRx actions, reducers and effects
├── environment/     API address
└── styles.css       Global theme
```

## Troubleshooting

| Problem | What to check |
| --- | --- |
| "Something went wrong" pop-up, or no products | The API is running, and `apiUrl` in `src/environment/environment.ts` is `http://localhost:5003/api` |
| API stops with a database error | MySQL is running and the password in your connection string is correct |
| `dotnet ef` is not recognised | Close and reopen the terminal after installing the tool |
| Browser shows a CORS error | Open the app on port `4200`. The API only accepts `http://localhost:4200` |
| `npm install` fails or warns about the Node version | Run `node -v` and compare it with the prerequisites |
