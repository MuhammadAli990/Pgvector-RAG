import { Router } from "express";
import { query } from "../../../scripts/query.js";
import { AppError } from "../../utils/AppError.js";


export const askRoute = Router();

askRoute.post("/", async (req, res, next) => {
  try {
      const { queryText } = req.body;

      if (!queryText || typeof queryText !== 'string') {
          throw new AppError("Query is required (as string)", 400);
      }

      const result = await query(queryText);

      res.json(result);

  } catch (err) {
      next(err);
  }
});