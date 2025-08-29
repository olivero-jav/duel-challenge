## About This Test

### Approach and Thought Process

After initially reading through the instructions, the list of possible tasks was long. I decided to focus on one main goal: enabling users to explore the data in a user-friendly way. To achieve this, the steps naturally followed this order:
- Data cleaning and loading through scripts.
- Consuming the data via an API and performing the necessary business logic.
- Connecting the frontend to the API to render the data in a browser.

### Challenges and Assumptions Made

The main challenge for me was data cleaning and loading, as this is the part most removed from my everyday responsibilities. Consequently, it ended up being the most time-consuming step. Once this was completed and MongoDB was working correctly, the rest of the process progressed much faster. Although there are aspects that could have been improved and some features I was unable to include, the main goal was achieved, so I am content with the results.

### Steps to Set Up the Solution

- Make sure you have an unzipped version of the users data folder in the same parent directory where this project will reside. The folder structure should look like this:

```python
your-folder/
├─ data/
│  └─ mixed/
└─ duel-challenge/
```

- Ensure you have a local instance of MongoDB running at `mongodb://localhost:27017/`.
- Install dependencies for both duel-challenge/client and duel-challenge/server with `npm i`.
- Run the data scripts in the server folder with `npm run clean-data` and then `npm run load-data`.
- Start both duel-challenge/server and duel-challenge/client with `npm start`.

For demonstration purposes, a random sample of 500 users is used from the full dataset of 10,000. This allows for faster loading and easier inspection of the data while preserving the overall trends.

### Samples

User Info Table
![User info](assets/table.png)
Platform Engagement Graph
![User info](assets/graph.png)