import { test, describe } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import {
  User,
  Admin,
  Project,
  JournalPost,
  Category,
  Comment,
  IssueReport
} from "../../../backend/src/app/database/models.js";

const validObjectId = () => new mongoose.Types.ObjectId();

describe("MongoDB Mongoose Schema Models Tests", () => {
  test("All seven Phase 1 models are registered and exported", () => {
    const models = [User, Admin, Project, JournalPost, Category, Comment, IssueReport];
    for (const Model of models) {
      assert.strictEqual(typeof Model, "function");
      assert.ok(Model.schema instanceof mongoose.Schema);
    }
  });

  test("User model validates Google auth fields, defaults, and role isolation", async () => {
    const user = new User({
      googleId: "google-12345",
      name: "Visitor User",
      email: "Visitor@Example.com"
    });
    await user.validate();

    assert.strictEqual(user.email, "visitor@example.com");
    assert.strictEqual(user.role, "user");
    assert.strictEqual(user.status, "active");
    assert.strictEqual(user.isDeleted, false);
    assert.strictEqual(user.deletedAt, null);

    const invalidUser = new User({ name: "No Google ID", email: "bad-email" });
    await assert.rejects(() => invalidUser.validate(), mongoose.Error.ValidationError);
  });

  test("Admin model protects sensitive fields with select: false and toJSON stripping", async () => {
    const admin = new Admin({
      username: "AdminRoot",
      email: "Admin@Example.com",
      passwordHash: "$2a$12$hashedpasswordplaceholder"
    });
    await admin.validate();

    assert.strictEqual(admin.username, "adminroot");
    assert.strictEqual(admin.role, "admin");
    assert.strictEqual(Admin.schema.path("passwordHash").options.select, false);
    assert.strictEqual(Admin.schema.path("passwordResetTokenHash").options.select, false);

    const json = admin.toJSON();
    assert.strictEqual("passwordHash" in json, false);
    assert.strictEqual("passwordResetTokenHash" in json, false);
    assert.strictEqual("passwordResetExpiresAt" in json, false);
  });

  test("Category model enforces valid slug format and scope enum", async () => {
    const category = new Category({
      name: "Web Development",
      slug: "web-development",
      scope: "journal"
    });
    await category.validate();
    assert.strictEqual(category.isActive, true);

    const badSlugCategory = new Category({
      name: "Bad",
      slug: "Invalid Slug!"
    });
    await assert.rejects(() => badSlugCategory.validate(), mongoose.Error.ValidationError);
  });

  test("Project model validates URLs, defaults, and status enums", async () => {
    const project = new Project({
      title: "Sabr Studio",
      slug: "sabr-studio",
      shortDescription: "Headless e-commerce and design flagship.",
      technologies: ["React", "Node.js", "MongoDB"],
      githubUrl: "https://github.com/Abu-Fazal/Sabr-Studio",
      liveUrl: "https://sabrstudio.in"
    });
    await project.validate();

    assert.strictEqual(project.status, "draft");
    assert.strictEqual(project.isFeatured, false);

    const badProject = new Project({
      title: "Broken URL Project",
      slug: "broken-url",
      shortDescription: "Invalid external url test",
      githubUrl: "ftp://invalid-protocol.com"
    });
    await assert.rejects(() => badProject.validate(), mongoose.Error.ValidationError);
  });

  test("JournalPost model validates required references, postType, and readingTime", async () => {
    const post = new JournalPost({
      title: "Understanding Serverless MongoDB Pooling",
      slug: "serverless-mongodb-pooling",
      excerpt: "How to cache Mongoose connections in Vercel serverless functions.",
      content: "<p>Detailed explanation</p>",
      categoryId: validObjectId(),
      authorId: validObjectId(),
      postType: "tutorial",
      readingTime: 5
    });
    await post.validate();
    assert.strictEqual(post.status, "draft");
    assert.strictEqual(post.likesCount, 0);

    const invalidPost = new JournalPost({
      title: "Missing Refs",
      slug: "missing-refs",
      excerpt: "Missing category and author",
      content: "<p>Text</p>",
      readingTime: 0
    });
    await assert.rejects(() => invalidPost.validate(), mongoose.Error.ValidationError);
  });

  test("Comment model supports single-level parentId replies and prevents self-reply", async () => {
    const parentComment = new Comment({
      postId: validObjectId(),
      userId: validObjectId(),
      content: "Very helpful article!"
    });
    await parentComment.validate();
    assert.strictEqual(parentComment.parentId, null);
    assert.strictEqual(parentComment.status, "visible");

    const reply = new Comment({
      postId: parentComment.postId,
      userId: validObjectId(),
      parentId: parentComment._id,
      content: "Thanks for reading!"
    });
    await reply.validate();

    const selfReply = new Comment({
      postId: validObjectId(),
      userId: validObjectId(),
      content: "Self reply"
    });
    selfReply.parentId = selfReply._id;
    await assert.rejects(() => selfReply.validate(), mongoose.Error.ValidationError);
  });

  test("IssueReport model validates guest/user reports and hides adminNotes by default", async () => {
    const report = new IssueReport({
      reporterEmail: "tester@example.com",
      issueType: "ui",
      title: "Button alignment on mobile",
      description: "Submit button overlaps footer text on 320px viewport.",
      affectedUrl: "https://abufazal.com/contact"
    });
    await report.validate();
    assert.strictEqual(report.status, "new");
    assert.strictEqual(IssueReport.schema.path("adminNotes").options.select, false);

    const invalidReport = new IssueReport({
      title: "Hi",
      description: "Too short"
    });
    await assert.rejects(() => invalidReport.validate(), mongoose.Error.ValidationError);
  });
});
