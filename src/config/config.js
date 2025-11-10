import dotenv from "dotenv";
import * as z from "zod";
import { envConfig } from "./config.schema.js";
dotenv.config();

//ensure hte env variables are loaded before server can start
export const validateConfig = function () {
  try {
    envConfig.parse(process.env);
  } catch (err) {
    if (err instanceof z.ZodError) {
      const errorBag = err.issues;
      for (const err of errorBag) {
        console.info(`${err.message} thrown for ${err.path[0]}`);
      }
    }
    throw err;
  }
};

//Get env keys from env
export const getEnvKey = function (key) {
  return process.env[key];
};

export const getOrThrowEnvKey = function (key) {
  const value = getEnvKey(key);
  if (!value) throw new Error(`Unknown env key: ${key}`);
  return value;
};
