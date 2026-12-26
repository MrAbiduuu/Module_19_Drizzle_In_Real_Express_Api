import { eq } from "drizzle-orm";
import { db } from "./db/index";
import { userTable } from "./db/schema/users";

const main = async () => {
  const result = await db
    .insert(userTable)
    .values({ name: "Neymar", age: 41, email: "neymar@example.com" })
    .returning();

  console.log(result);
  await db.$client.end();
};

main();
