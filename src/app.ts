import express, { Express } from "express";
import {getRichestClient, getTotalWealth, getClientsByNamePrefix } from "./clients/clientService"
const app = express();

app.use(express.json());


// Add two new get endpoints below
// 1 Get richest client
// 2 Get total wealth of all clients
// 3 Get clients where full name starts with "Mike"



/**
 * Health check endpoint that returns server status information
 * @returns JSON response with server health metrics
 */
app.get("/api/v1/health", (req, res) => {


    res.json("Health Check OK" );
});



export default app;