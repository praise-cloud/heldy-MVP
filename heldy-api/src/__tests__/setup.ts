// Runs before every test file: swaps the DB connection for the test database
// so integration suites hit a disposable Postgres instead of the dev DB.
import "dotenv/config";

if (process.env.DATABASE_URL_TEST) {
  process.env.DATABASE_URL = process.env.DATABASE_URL_TEST;
}