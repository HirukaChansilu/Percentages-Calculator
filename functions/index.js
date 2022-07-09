const functions = require("firebase-functions");
const {initializeApp, applicationDefault} = require("firebase-admin/app");
const express = require("express");
const app = express();

initializeApp({
  credential: applicationDefault(),
});

app.get("/api", (req, res) => {
  res.send("Hello World!");
});

exports.api = functions.https.onRequest(app);
