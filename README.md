## In this Project We maily Focus on: 
useEffect（data request）

useState(store news data, load state and error log)  

Asynchronous requests (fetch / axios)  

Conditional rendering (loading / error / content)  

Pagination, buttons, component splitting


# News Aggregator & Real-Time Exchange Rates

A simple React application that aggregates news headlines and displays real-time USD exchange rates to CNY, EUR, and SEK with a live-updating line chart.

## Features

- Fetches top news headlines from [NewsAPI](https://newsapi.org/)  
- Search news by keyword  
- Pagination: display 10 news items per page with “Next Page” button  
- Displays real-time exchange rates for USD → CNY, EUR, SEK  
- Line chart shows exchange rate trends since page load  
- Responsive layout: news list on the left, exchange rates on the right (stacks vertically on small screens)  
- Error handling and loading states for both news and rates  

## Demo

![Demo Screenshot](screenshot.png)  
*(Add a screenshot of your app here if you like)*

## Technologies Used

- React 18  
- Vite (React template)  
- Recharts (for line chart)  
- NewsAPI (news data)  
- [ExchangeRate.host](https://exchangerate.host) (free exchange rate API)  
- CSS Flexbox for responsive layout  

## Getting Started

### Prerequisites

- Node.js v16+  
- npm v8+  

### Installation

```bash
# Clone the repository
git clone https://github.com/cl17189/news-aggregator.git
cd news-aggregator

# Install dependencies
npm install

# Start development server
npm run dev
```
Open your browser at http://localhost:5173 to view the app.

Notes

+ NewsAPI requires a free API key. Replace API_KEY in your code with your own key.

+ Exchange rates are fetched from https://api.exchangerate.host/latest, which does not require an API key.

### Project Structure

``` bash
news-aggregator/
├─ src/
│  ├─ App.jsx
│  ├─ App.css
│  ├─ components/
│  │  ├─ NewsColumn.jsx
│  │  └─ RateColumn.jsx
│  └─ main.jsx
├─ index.html
├─ package.json
└─ README.md
```
![Demo Screenshot](./assets/n-a.png)
