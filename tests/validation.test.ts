import assert from "node:assert/strict";
import { test } from "node:test";
import { isRateLimited } from "../src/lib/rate-limit.ts";
import { enquirySubject, formatEnquiry, validateEnquiry, validateField } from "../src/lib/validation.ts";

test("project enquiry needs a name, email, service and message", () => {
  assert.deepEqual(Object.keys(validateEnquiry("project", {}).errors), ["name", "email", "service", "goals"]);
  const minimal = { name: "Asha", email: "a@b.co", service: "Not sure yet", goals: "New site" };
  assert.equal(validateEnquiry("project", minimal).valid, true);
});

test("invalid emails are rejected", () => {
  for (const email of ["asha", "asha@", "a@b", "a b@c.com", "a@b..com", "@c.com"])
    assert.notEqual(validateField("project", "email", email), "", email);
  for (const email of ["a@b.co", "first.last+tag@mail.example.co.uk"])
    assert.equal(validateField("project", "email", email), "", email);
});

test("phone numbers accept common international formats", () => {
  for (const phone of ["", "+91 98765 43210", "+44 20 7946 0018", "(415) 555-0132"])
    assert.equal(validateField("project", "phone", phone), "", phone);
  for (const phone of ["12", "abc1234567"])
    assert.notEqual(validateField("project", "phone", phone), "", phone);
});

test("long input is refused and unknown or non-text fields are ignored", () => {
  const { errors, values } = validateEnquiry("project", {
    name: "A",
    email: "a@b.co",
    service: "Other",
    goals: "x".repeat(2001),
    company: { a: 1 },
    admin: "yes",
  });
  assert.deepEqual(Object.keys(errors), ["goals"]);
  assert.equal(values.company, "");
  assert.equal("admin" in values, false);
});

test("message keeps special characters and the subject cannot contain line breaks", () => {
  const values = {
    name: "José\r\nBcc: x@y.z",
    email: "a@b.co",
    link: "shop.in",
    problem: "Slow & <b>odd</b> 🙂",
  };
  assert.match(formatEnquiry("review", values), /Biggest problem: Slow & <b>odd<\/b> 🙂/);
  assert.doesNotMatch(enquirySubject("review", values), /[\r\n]/);
});

test("rate limit allows five requests, then blocks until the window passes", () => {
  const now = 1_000_000;
  for (let i = 0; i < 5; i++) assert.equal(isRateLimited("ip", 5, 1000, now), false);
  assert.equal(isRateLimited("ip", 5, 1000, now), true);
  assert.equal(isRateLimited("ip", 5, 1000, now + 1001), false);
});
