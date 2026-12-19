
import { z } from "zod";

export const registerUserSchema = z.object({
  body: z.object({
    full_name: z
      .string("full_name must be string")
      .trim()
      .min(3, "full_name must be at least 3 characters long")
      .max(50, "full_name must not exceed 50 characters"),

    email: z
      .email({
        error: (issue) =>
          issue.input === undefined
            ? "email is required"
            : "invalid email format",
      })
      .trim()
      .toLowerCase(),

    password: z
      .string("password must be a string")
      .min(8, "password must be at least 8 characters long"),

    phone: z
      .string("phone must be a string")
      .trim()
      .min(10, "phone must be at least 10 characters")
      .max(15, "phone must not exceed 15 characters"),
  }),

  params: z.object({}).default({}),
  query: z.object({}).default({}),
});


export const loginSchema = z.object({
  body:z.object({
  email:z.email({
    error:(issue)=>{
      issue.input===undefined ?
      "email is required":
      "invalid email format"
    }
  }),
  password:z
  .string("password must be string")
  .min(8,"password must be at least 8 characters long")

  }),

  params:z.object({}).default({}),
  query:z.object({}).default({})

});