const express = require("express");
const path = require("path");
const { MongoClient } = require("mongodb");

const app = express();
const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGO_URI;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let mongoClient;
let votesCollection;
let memoryVotes = { cats: 0, dogs: 0 };

async function connectMongo() {
  if (!mongoUri) return;

  try {
    mongoClient = new MongoClient(mongoUri);
    await mongoClient.connect();
    const db = mongoClient.db("cats_vs_dogs");
    votesCollection = db.collection("votes");

    const saved = await votesCollection.findOne({ _id: "totals" });
    if (!saved) {
      await votesCollection.insertOne({ _id: "totals", cats: 0, dogs: 0 });
    }
  } catch (error) {
    console.warn("MongoDB unavailable; using in-memory votes:", error.message);
  }
}

async function getVotes() {
  if (votesCollection) {
    const saved = await votesCollection.findOne({ _id: "totals" });
    return {
      cats: saved?.cats || 0,
      dogs: saved?.dogs || 0
    };
  }
  return memoryVotes;
}

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/api/votes", async (_req, res) => {
  res.json(await getVotes());
});

app.post("/api/vote", async (req, res) => {
  const choice = req.body.choice;
  if (!["cats", "dogs"].includes(choice)) {
    return res.status(400).json({ error: "choice must be cats or dogs" });
  }

  if (votesCollection) {
    await votesCollection.updateOne(
      { _id: "totals" },
      { $inc: { [choice]: 1 } },
      { upsert: true }
    );
  } else {
    memoryVotes[choice] += 1;
  }

  res.json(await getVotes());
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

async function start() {
  await connectMongo();
  app.listen(port, "0.0.0.0", () => {
    console.log(`Cats vs Dogs app listening on port ${port}`);
  });
}

if (require.main === module) {
  start();
}

module.exports = app;
